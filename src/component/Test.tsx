import { TEST_CONST } from '../constant/test-const';

const Test = () => {
  return (
    <div>
      <h1>Test</h1>
      <p>TEST_CONST_1: {TEST_CONST?.TEST_CONST_1}</p>
      <p>TEST_CONST_2: {TEST_CONST?.TEST_CONST_2}</p>
    </div>
  )
}

export default Test;