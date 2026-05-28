const num_btns = document.querySelectorAll('#num');
const operator_btns = document.querySelectorAll('#operator');
const resultVertical = document.querySelector('#resultVertical');
const resultHorizontal = document.querySelector('#resultHorizontal');
const resetBtns = document.querySelectorAll('#reset');
const signBtns = document.querySelectorAll('#sign');
const percentageBtns = document.querySelectorAll('#percentage');
const calculateBtns = document.querySelectorAll('#calculate');
const decimal_pointBtns = document.querySelectorAll('#decimal_point');
const R0Btns = document.querySelectorAll('#R0');
const R2Btns = document.querySelectorAll('#R2');
const squareBtns = document.querySelectorAll('#square');
const sqrtBtns = document.querySelectorAll('#squrt');
const factorialBtns = document.querySelectorAll('#factorial');
const log10Btns = document.querySelectorAll('#log10');
const tenPowBtns = document.querySelectorAll('#tenPow');
const xPowBtns = document.querySelectorAll('#xPow');

let number1Vertical = '';
let number2Vertical = '';
let operatorVertical = '';
let number1Horizontal = '';
let number2Horizontal = '';
let operatorHorizontal = '';

// alert 설정
const alert_param = { icon: 'warning', title: '숫자를 입력해 주세요!' };
const warning_notice = Swal.mixin({
  toast: true,
  position: 'center-center',
  showConfirmButton: false,
  timer: 1000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer);
    toast.addEventListener('mouseleave', Swal.resumeTimer);
  }
});

// 현재 모드 확인 함수
const getCurrentMode = () => {
  const verticalDisplay = window.getComputedStyle(document.getElementById('VerticalBody')).display;
  return verticalDisplay !== 'none' ? 'vertical' : 'horizontal';
};

// 결과를 업데이트하는 함수
const updateResult = (resultField, value) => {
  resultField.value = value;
};

// 숫자 버튼 이벤트
const click_num = (event) => {
  const currentMode = getCurrentMode();
  const clickedNumber = event.target.textContent.trim();
  
  // 파이 버튼 처리
  let numberToAdd = clickedNumber;
  if (clickedNumber.includes('π')) {
    numberToAdd = String(Math.PI);
  }

  if (currentMode === 'vertical') {
    if (!operatorVertical) {
      // 파이를 누르면 기존 값을 대체
      if (clickedNumber.includes('π')) {
        number1Vertical = numberToAdd;
      } else {
        // 일반 숫자는 이어붙이기
        number1Vertical += numberToAdd;
      }
      updateResult(resultVertical, number1Vertical);
    } else {
      // 연산자가 있을 때 (두 번째 숫자)
      if (clickedNumber.includes('π')) {
        number2Vertical = numberToAdd;
      } else {
        number2Vertical += numberToAdd;
      }
      updateResult(resultVertical, number2Vertical);
    }
  } else {
    if (!operatorHorizontal) {
      // 파이를 누르면 기존 값을 대체
      if (clickedNumber.includes('π')) {
        number1Horizontal = numberToAdd;
      } else {
        // 일반 숫자는 이어붙이기
        number1Horizontal += numberToAdd;
      }
      updateResult(resultHorizontal, number1Horizontal);
    } else {
      // 연산자가 있을 때 (두 번째 숫자)
      if (clickedNumber.includes('π')) {
        number2Horizontal = numberToAdd;
      } else {
        number2Horizontal += numberToAdd;
      }
      updateResult(resultHorizontal, number2Horizontal);
    }
  }
};

// 연산자 버튼 클릭 이벤트
const click_operator = (event) => {
  const currentMode = getCurrentMode();
  const operator = event.target.textContent;

  if (currentMode === 'vertical') {
    if (number1Vertical) {
      if (number2Vertical) {
        click_calculate();
      }
      operatorVertical = operator;
    } else {
      warning_notice.fire(alert_param);
    }
  } else {
    if (number1Horizontal) {
      if (number2Horizontal) {
        click_calculate();
      }
      operatorHorizontal = operator;
    } else {
      warning_notice.fire(alert_param);
    }
  }
};

// 결과 버튼 이벤트
const click_calculate = () => {
  const currentMode = getCurrentMode();
  let result;

  if (currentMode === 'vertical' && number2Vertical) {
    switch (operatorVertical) {
      case '÷':
        result = Number(number1Vertical) / Number(number2Vertical);
        break;
      case '×':
        result = Number(number1Vertical) * Number(number2Vertical);
        break;
      case '-':
        result = Number(number1Vertical) - Number(number2Vertical);
        break;
      case '+':
        result = Number(number1Vertical) + Number(number2Vertical);
        break;
      case 'x^y':
        result = Math.pow(Number(number1Vertical), Number(number2Vertical));
        break;
    }
    updateResult(resultVertical, result);
    resetCalculatorState('vertical', result);
  } else if (currentMode === 'horizontal' && number2Horizontal) {
    switch (operatorHorizontal) {
      case '÷':
        result = Number(number1Horizontal) / Number(number2Horizontal);
        break;
      case '×':
        result = Number(number1Horizontal) * Number(number2Horizontal);
        break;
      case '-':
        result = Number(number1Horizontal) - Number(number2Horizontal);
        break;
      case '+':
        result = Number(number1Horizontal) + Number(number2Horizontal);
        break;
      case 'x^y':
        result = Math.pow(Number(number1Horizontal), Number(number2Horizontal));
        break;
    }
    updateResult(resultHorizontal, result);
    resetCalculatorState('horizontal', result);
  } else {
    if (currentMode === 'vertical' && !number2Vertical && number1Vertical) {
      return;
    } else if (currentMode === 'horizontal' && !number2Horizontal && number1Horizontal) {
      return;
    }
    warning_notice.fire(alert_param);
  }
};

// 초기화 함수
const resetCalculatorState = (mode, result) => {
  if (mode === 'vertical') {
    number1Vertical = String(result);
    number2Vertical = '';
    operatorVertical = '';
  } else {
    number1Horizontal = String(result);
    number2Horizontal = '';
    operatorHorizontal = '';
  }
};

// AC 버튼 클릭 이벤트
const click_reset = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    number1Vertical = '';
    number2Vertical = '';
    operatorVertical = '';
    updateResult(resultVertical, '');
  } else {
    number1Horizontal = '';
    number2Horizontal = '';
    operatorHorizontal = '';
    updateResult(resultHorizontal, '');
  }
};

// 부호 변환 버튼 클릭 이벤트
const click_sign = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      number1Vertical = String(-Number(number1Vertical));
      updateResult(resultVertical, number1Vertical);
    }
  } else {
    if (number1Horizontal) {
      number1Horizontal = String(-Number(number1Horizontal));
      updateResult(resultHorizontal, number1Horizontal);
    }
  }
};

// 백분율 버튼 클릭 이벤트
const click_percentage = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      const percentValue = Number(number1Vertical) / 100;
      updateResult(resultVertical, percentValue);
      number1Vertical = String(percentValue);
    }
  } else {
    if (number1Horizontal) {
      const percentValue = Number(number1Horizontal) / 100;
      updateResult(resultHorizontal, percentValue);
      number1Horizontal = String(percentValue);
    }
  }
};

// 소수점 버튼 클릭 이벤트
const click_decimal_point = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (!operatorVertical) {
      if (!number1Vertical.includes('.')) {
        number1Vertical += '.';
        updateResult(resultVertical, number1Vertical);
      }
    } else {
      if (!number2Vertical.includes('.')) {
        number2Vertical += '.';
        updateResult(resultVertical, number2Vertical);
      }
    }
  } else {
    if (!operatorHorizontal) {
      if (!number1Horizontal.includes('.')) {
        number1Horizontal += '.';
        updateResult(resultHorizontal, number1Horizontal);
      }
    } else {
      if (!number2Horizontal.includes('.')) {
        number2Horizontal += '.';
        updateResult(resultHorizontal, number2Horizontal);
      }
    }
  }
};

// 제곱 버튼 클릭 이벤트
const click_square = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      const result = Math.pow(Number(number1Vertical), 2);
      updateResult(resultVertical, result);
      resetCalculatorState('vertical', result);
    } else {
      warning_notice.fire(alert_param);
    }
  } else {
    if (number1Horizontal) {
      const result = Math.pow(Number(number1Horizontal), 2);
      updateResult(resultHorizontal, result);
      resetCalculatorState('horizontal', result);
    } else {
      warning_notice.fire(alert_param);
    }
  }
};

// 제곱근 버튼 클릭 이벤트
const click_sqrt = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      const result = Math.sqrt(Number(number1Vertical));
      updateResult(resultVertical, result);
      resetCalculatorState('vertical', result);
    } else {
      warning_notice.fire(alert_param);
    }
  } else {
    if (number1Horizontal) {
      const result = Math.sqrt(Number(number1Horizontal));
      updateResult(resultHorizontal, result);
      resetCalculatorState('horizontal', result);
    } else {
      warning_notice.fire(alert_param);
    }
  }
};

// R0 버튼 클릭 이벤트
const click_R0 = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      const num = Math.floor(Number(number1Vertical));
      updateResult(resultVertical, num);
      number1Vertical = String(num);
    }
  } else {
    if (number1Horizontal) {
      const num = Math.floor(Number(number1Horizontal));
      updateResult(resultHorizontal, num);
      number1Horizontal = String(num);
    }
  }
};

// R2 버튼 클릭 이벤트
const click_R2 = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      const num = parseFloat(number1Vertical).toFixed(2);
      updateResult(resultVertical, num);
      number1Vertical = num;
    }
  } else {
    if (number1Horizontal) {
      const num = parseFloat(number1Horizontal).toFixed(2);
      updateResult(resultHorizontal, num);
      number1Horizontal = num;
    }
  }
};

for (let btn of squareBtns) btn.addEventListener('click', click_square);
for (let btn of sqrtBtns) btn.addEventListener('click', click_sqrt);
for (let btn of R0Btns) btn.addEventListener('click', click_R0);
for (let btn of R2Btns) btn.addEventListener('click', click_R2);

// 팩토리얼 계산
const factorial = (n) => {
  n = Math.floor(Math.abs(n));
  if (n > 170) return Infinity;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
};

const click_factorial = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      const result = factorial(Number(number1Vertical));
      updateResult(resultVertical, result);
      resetCalculatorState('vertical', result);
    } else { warning_notice.fire(alert_param); }
  } else {
    if (number1Horizontal) {
      const result = factorial(Number(number1Horizontal));
      updateResult(resultHorizontal, result);
      resetCalculatorState('horizontal', result);
    } else { warning_notice.fire(alert_param); }
  }
};

const click_log10 = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      const result = Math.log10(Number(number1Vertical));
      updateResult(resultVertical, result);
      resetCalculatorState('vertical', result);
    } else { warning_notice.fire(alert_param); }
  } else {
    if (number1Horizontal) {
      const result = Math.log10(Number(number1Horizontal));
      updateResult(resultHorizontal, result);
      resetCalculatorState('horizontal', result);
    } else { warning_notice.fire(alert_param); }
  }
};

const click_tenPow = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      const result = Math.pow(10, Number(number1Vertical));
      updateResult(resultVertical, result);
      resetCalculatorState('vertical', result);
    } else { warning_notice.fire(alert_param); }
  } else {
    if (number1Horizontal) {
      const result = Math.pow(10, Number(number1Horizontal));
      updateResult(resultHorizontal, result);
      resetCalculatorState('horizontal', result);
    } else { warning_notice.fire(alert_param); }
  }
};

const click_xPow = () => {
  const currentMode = getCurrentMode();
  if (currentMode === 'vertical') {
    if (number1Vertical) {
      if (number2Vertical) click_calculate();
      operatorVertical = 'x^y';
    } else { warning_notice.fire(alert_param); }
  } else {
    if (number1Horizontal) {
      if (number2Horizontal) click_calculate();
      operatorHorizontal = 'x^y';
    } else { warning_notice.fire(alert_param); }
  }
};

for (let btn of factorialBtns) btn.addEventListener('click', click_factorial);
for (let btn of log10Btns) btn.addEventListener('click', click_log10);
for (let btn of tenPowBtns) btn.addEventListener('click', click_tenPow);
for (let btn of xPowBtns) btn.addEventListener('click', click_xPow);

// 숫자 버튼에 이벤트 추가
for (let num_btn of num_btns) {
  num_btn.addEventListener('click', click_num);
}

// 연산자 버튼에 이벤트 추가
for (let operator_btn of operator_btns) {
  operator_btn.addEventListener('click', click_operator);
}

// AC 버튼에 이벤트 추가
for (let resetBtn of resetBtns) {
  resetBtn.addEventListener('click', click_reset);
}

// +/- 버튼에 이벤트 추가
for (let signBtn of signBtns) {
  signBtn.addEventListener('click', click_sign);
}

// % 버튼에 이벤트 추가
for (let percentageBtn of percentageBtns) {
  percentageBtn.addEventListener('click', click_percentage);
}

// = 버튼에 이벤트 추가
for (let calculateBtn of calculateBtns) {
  calculateBtn.addEventListener('click', click_calculate);
}

// 소수점 버튼에 이벤트 추가
for (let decimal_pointBtn of decimal_pointBtns) {
  decimal_pointBtn.addEventListener('click', click_decimal_point);
}