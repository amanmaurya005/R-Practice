import { useState } from 'react'
// import CheckBox from "./CheckBox.jsx"
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa'

export default function App() {
  const [firstBox, setFirstBox] = useState([
    "Lorem, ipsum dolor 1",
    "Lorem, ipsum dolor 2",
    "Lorem, ipsum dolor 3",
    "Lorem, ipsum dolor 4",
  ]);

  const [secondBox, setSecondBox] = useState([]);

  const [checkedFirst, setCheckedFirst] = useState([]);
  const [checkedSecond, setCheckedSecond] = useState([]);

  // checkbox handler (first box)
  const handleFirstCheck = (item) => {
    if (checkedFirst.includes(item)) {
      setCheckedFirst(checkedFirst.filter(i => i !== item));
    } else {
      setCheckedFirst([...checkedFirst, item]);
    }
  };

  // checkbox handler (second box)
  const handleSecondCheck = (item) => {
    if (checkedSecond.includes(item)) {
      setCheckedSecond(checkedSecond.filter(i => i !== item));
    } else {
      setCheckedSecond([...checkedSecond, item]);
    }
  };

  // → move to second box
  const moveRight = () => {
    setSecondBox([...secondBox, ...checkedFirst]);
    setFirstBox(firstBox.filter(item => !checkedFirst.includes(item)));
    setCheckedFirst([]);
  };

  // ← move to first box
  const moveLeft = () => {
    setFirstBox([...firstBox, ...checkedSecond]);
    setSecondBox(secondBox.filter(item => !checkedSecond.includes(item)));
    setCheckedSecond([]);
  };

  return (
    <div className="parent flex w-full bg-blue-500 p-6 gap-4">

      {/* First Box */}
      <div className="firstBox bg-white p-4 w-1/3">
        {firstBox.map(item => (
          <div key={item}>
            <input
              type="checkbox"
              onChange={() => handleFirstCheck(item)}
            />
            <span className="ml-2">{item}</span>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="buttons flex flex-col gap-4 justify-center">
        <button onClick={moveRight}>
          <FaArrowRight />
        </button>
        <button onClick={moveLeft}>
          <FaArrowLeft />
        </button>
      </div>

      {/* Second Box */}
      <div className="secondBox bg-white p-4 w-1/3 border">
        {secondBox.map(item => (
          <div key={item}>
            <input
              type="checkbox"
              onChange={() => handleSecondCheck(item)}
            />
            <span className="ml-2">{item}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
