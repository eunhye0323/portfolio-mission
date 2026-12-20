/**
 * form.js — Contact 폼 유효성 검사
 *
 * [상태 흐름 3] input/blur/submit 이벤트 → formState(values, errors, touched, status) 변경
 *               → render()가 에러 메시지 표시/숨김, 입력칸 테두리, 결과 메시지 갱신
 *
 * - 빈 필드 제출 불가(필수값), 이메일 형식 검사
 * - 에러 메시지는 각 입력칸 바로 아래(.form__error)에 표시
 * - 아직 건드리지 않은 칸은 에러를 숨기고(touched), 한 번 벗어난 뒤부터는 입력할 때마다 즉시 재검사
 * - submit 시 event.preventDefault()로 새로고침을 막고 성공 메시지 표시
 */
(() => {
  // 보너스 3: Formspree 엔드포인트(예: 'https://formspree.io/f/abcdwxyz')를 넣으면 실제로 전송된다.
  // 비워 두면 네트워크 전송 없이 0.8초 뒤 성공으로 처리(시뮬레이션)한다.
  const FORM_ENDPOINT = '';
  // 브라우저의 email 검사에 더해 아이디의 빈 구간과 도메인 끝부분을 검사한다.
  const EMAIL_PATTERN = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@]+\.[a-z]{2,}$/i;
  const MIN_NAME = 2;
  const MIN_MESSAGE = 10;

  const form = document.querySelector('#contact-form');
  const submitBtn = form.querySelector('.form__submit');
  const resultEl = document.querySelector('#form-result');
  const FIELD_NAMES = ['name', 'email', 'message'];

  if (!FORM_ENDPOINT) {
    document.querySelector('#contact-note').textContent =
      '입력 검증을 체험하는 데모 폼입니다. 작성한 내용은 실제로 전송되지 않습니다.';
  }

  // 필드별 검증 규칙: 통과하면 '', 실패하면 에러 메시지
  const validators = {
    name: (value) => {
      const text = value.trim();
      if (!text) return '이름을 입력해 주세요.';
      if (text.length < MIN_NAME) return `이름은 ${MIN_NAME}자 이상 입력해 주세요.`;
      return '';
    },
    email: (value) => {
      const text = value.trim();
      if (!text) return '이메일을 입력해 주세요.';
      if (form.elements.email.validity.typeMismatch || !EMAIL_PATTERN.test(text)) {
        return '올바른 이메일 형식이 아닙니다. (예: you@example.com)';
      }
      return '';
    },
    message: (value) => {
      const text = value.trim();
      if (!text) return '메시지를 입력해 주세요.';
      if (text.length < MIN_MESSAGE) return `메시지는 ${MIN_MESSAGE}자 이상 입력해 주세요. (현재 ${text.length}자)`;
      return '';
    },
  };

  const validate = (values) =>
    Object.fromEntries(FIELD_NAMES.map((name) => [name, validators[name](values[name])]));

  const hasErrors = (errors) => Object.values(errors).some(Boolean);

  const emptyValues = () => Object.fromEntries(FIELD_NAMES.map((name) => [name, '']));
  const untouched = () => Object.fromEntries(FIELD_NAMES.map((name) => [name, false]));

  const RESULT_MESSAGES = {
    success: FORM_ENDPOINT
      ? '메시지가 전송되었습니다. 감사합니다!'
      : '입력 검증에 성공했습니다. 데모이므로 메시지는 전송되지 않았습니다.',
    error: '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.',
    invalid: '입력 내용을 다시 확인해 주세요.',
  };

  // ---- render: 상태 → DOM ----
  const render = ({ errors, touched, status }) => {
    FIELD_NAMES.forEach((name) => {
      const input = form.elements[name];
      const field = input.closest('.form__field');
      const errorEl = document.querySelector(`#${name}-error`);
      const message = touched[name] ? errors[name] : '';

      errorEl.textContent = message;
      input.setAttribute('aria-invalid', String(Boolean(message)));

      field.classList.remove('is-invalid', 'is-valid');
      if (message) field.classList.add('is-invalid');
      else if (touched[name]) field.classList.add('is-valid');
    });

    const submitting = status === 'submitting';
    submitBtn.disabled = submitting;
    submitBtn.textContent = FORM_ENDPOINT
      ? (submitting ? '보내는 중...' : '보내기')
      : (submitting ? '확인 중...' : '입력 확인');

    resultEl.textContent = RESULT_MESSAGES[status] ?? '';
    resultEl.classList.toggle('is-success', status === 'success');
    resultEl.classList.toggle('is-error', status === 'error' || status === 'invalid');
  };

  // 브라우저 자동완성으로 이미 채워진 값까지 초기 상태로 읽어 온다
  const initialValues = Object.fromEntries(FIELD_NAMES.map((name) => [name, form.elements[name].value]));
  const formState = createState(
    { values: initialValues, errors: validate(initialValues), touched: untouched(), status: 'idle' },
    render,
  );

  // ---- input 이벤트: 값 변경 → 즉시 재검사 ----
  form.addEventListener('input', ({ target }) => {
    const { name, value } = target;
    if (!FIELD_NAMES.includes(name)) return;

    formState.setState(({ values, status }) => {
      const nextValues = { ...values, [name]: value };
      return {
        values: nextValues,
        errors: validate(nextValues),
        // 성공/실패 메시지가 떠 있던 상태에서 다시 입력하기 시작하면 메시지를 지운다
        status: status === 'submitting' ? status : 'idle',
      };
    });
  });

  // ---- focusout(blur): 칸을 한 번 벗어나면 그 칸의 에러를 보여 주기 시작 ----
  form.addEventListener('focusout', ({ target }) => {
    const { name } = target;
    if (!FIELD_NAMES.includes(name)) return;
    formState.setState(({ touched }) => ({ touched: { ...touched, [name]: true } }));
  });

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const sendMessage = async (values) => {
    if (!FORM_ENDPOINT) {
      await wait(800); // 시뮬레이션
      return;
    }
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
    });
    if (!response.ok) throw new Error(`Form submit failed: ${response.status}`);
  };

  // ---- submit 이벤트 ----
  form.addEventListener('submit', async (event) => {
    event.preventDefault(); // 페이지 새로고침(기본 제출) 방지

    const { values, status } = formState.getState();
    if (status === 'submitting') return;

    const errors = validate(values);
    const allTouched = Object.fromEntries(FIELD_NAMES.map((name) => [name, true]));

    if (hasErrors(errors)) {
      formState.setState({ errors, touched: allTouched, status: 'invalid' });
      // 첫 번째 잘못된 칸으로 포커스 이동
      const [firstInvalid] = FIELD_NAMES.filter((name) => errors[name]);
      form.elements[firstInvalid].focus();
      return;
    }

    formState.setState({ errors, touched: allTouched, status: 'submitting' });
    try {
      const trimmed = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
      await sendMessage(trimmed);
      form.reset();
      const cleared = emptyValues();
      formState.setState({ values: cleared, errors: validate(cleared), touched: untouched(), status: 'success' });
    } catch (error) {
      console.error(error);
      formState.setState({ status: 'error' });
    }
  });
})();
