import React, { useState } from "react";

import Image from "next/image";
import { useRouter } from "next/router";

import icon1 from "../public/images/trip/Group 22133.png";
import icon2 from "../public/images/trip/Group 22134.png";
import icon3 from "../public/images/trip/Group 22135.png";

import MydModalWithGrid from "../components/modal";

import styles from "../styles/TripOne.module.css";

import Calendar from "react-calendar";
import Popup from "reactjs-popup";

function TripOne() {
  const router = useRouter();

  const [modalShow, setModalShow] = useState(false);
  const [userInfo, setUserInfo] = useState([]);
  const [input1, setInput1] = useState(false);
  const [info, setInfo] = useState("");
  const [input2, setInput2] = useState(false);
  const [input3, setInput3] = useState(false);
  const [inputTwo, setInputTwo] = useState("");
  const [inputThree, setInputThree] = useState("");
  const [count, setCount] = useState(0);

  // Date is stored as an array because Calendar uses selectRange
  const [date, setDate] = useState([new Date(), new Date()]);

  const [local, setLocal] = useState("");

  const startDate =
    Array.isArray(date) && date[0]
      ? new Date(date[0]).toDateString()
      : "";

  const endDate =
    Array.isArray(date) && date[1]
      ? new Date(date[1]).toDateString()
      : "";

  const handleChange = (key) => {
    if (userInfo.indexOf(key) === -1) {
      setUserInfo([...userInfo, key]);
    } else {
      const filter = userInfo.filter((item) => item !== key);
      setUserInfo(filter);
    }
  };

  const handleClick = () => {
    toggleInput1();

    // Temporary variable instead of directly changing React state
    const infoValue = userInfo.join(", ");

    setInfo(infoValue);
    setModalShow(false);
  };

  function toggleInput1() {
    setModalShow(true);
    setInput1(!input1);
  }

  function toggleInput2() {
    setInput2(!input2);
  }

  function toggleInput3() {
    setInput3(!input3);
  }

  function increment() {
    setCount((prevCount) => prevCount + 1);
  }

  function decrement() {
    setCount((prevCount) => {
      if (prevCount > 0) {
        return prevCount - 1;
      }

      return 0;
    });
  }

  function inputTwoBtn() {
    toggleInput2();
    setInputTwo(count);
  }

  function inputThreeBtn() {
    toggleInput3();
    setInputThree(date);
  }

  const handleSubmitInput1 = () => {
    // Create destination string without modifying React state directly
    const localValue = userInfo.join(", ");

    setLocal(localValue);

    const obj = {
      destination: localValue,
      guests: count,
      startdate: startDate,
      enddate: endDate,
    };

    localStorage.setItem("trip_one", JSON.stringify(obj));

    // Go to Trip Two after saving
    router.push("/tripTwo");
  };

  return (
    <div>
      <div className={styles.main_top_background}>
        <div className="container">
          <div
            className="row justify-content-center"
            id={styles.icon_main_row}
          >
            <div className="col-1 p-0">
              <Image src={icon1} alt="trip_section_logo" />
            </div>

            <div className="col-3 p-0">
              <div className={styles.tripOne_line}></div>
            </div>

            <div className="col-1 p-0">
              <Image src={icon2} alt="trip_section_logo" />
            </div>

            <div className="col-3 p-0">
              <div className={styles.tripOne_line}></div>
            </div>

            <div className="col-1 p-0">
              <Image src={icon3} alt="trip_section_logo" />
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-md-7">
              {/* First input - Destination */}
              <div
                onClick={toggleInput1}
                className={styles.input_field}
              >
                {info.length === 0 ? "Choose Destination" : info}
              </div>

              {/* Destination popup */}
              <MydModalWithGrid
                show={modalShow}
                change={handleChange}
                onHide={() => handleClick()}
                selectCity={userInfo.length}
              />

              {/* Second input - Guests */}
              <div
                onClick={toggleInput2}
                className={styles.input_field}
              >
                {inputTwo.length === 0 ? "No. of Guests" : inputTwo}
              </div>

              {/* Guest popup */}
              <div
                style={{
                  display: input2 ? "block" : "none",
                }}
              >
                <div className="container">
                  <div className="row justify-content-center">
                    <div
                      className="col-md-3 text-center"
                      id={styles.tripOne_inputtwo_container}
                    >
                      <div className="row justify-content-center">
                        <div className="col-md-12">
                          <div
                            className={
                              styles.tripOne_inputtwo_content_container
                            }
                          >
                            <div>
                              <button
                                onClick={decrement}
                                className="btn rounded-pill"
                                id={styles.increment}
                              >
                                <i className="fa fa-minus"></i>
                              </button>
                            </div>

                            <p
                              className={styles.tripOne_content_btn}
                              value={inputTwo}
                            >
                              {count}
                            </p>

                            <div>
                              <button
                                onClick={increment}
                                id={styles.increment}
                                className="btn rounded-pill"
                              >
                                <i className="fa fa-plus"></i>
                              </button>
                            </div>
                          </div>
                        </div>

                        <div
                          className={
                            styles.tripOne_inputone_btn_container
                          }
                        >
                          <button
                            className={styles.tripOne_inputone_btn}
                            onClick={inputTwoBtn}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Date picker */}
              <Popup
                position="top center"
                id={styles.calender_popup}
                trigger={
                  <div
                    disabled={!inputTwo}
                    onClick={toggleInput3}
                    className={styles.input_field}
                  >
                    {inputThree.length === 0
                      ? "Select the Start & End Date"
                      : `${startDate} - ${endDate}`}
                  </div>
                }
                contentStyle={{
                  borderRadius: "10px",
                }}
                modal
                nested
              >
                {(close) => (
                  <div className="calendar-container">
                    <Calendar
                      value={date}
                      minDate={new Date()}
                      onChange={setDate}
                      selectRange={true}
                    />

                    <div
                      className={
                        styles.tripOne_inputone_btn_container1
                      }
                      onClick={() => {
                        close();
                      }}
                    >
                      <button
                        className={styles.tripOne_inputone_btn1}
                        onClick={inputThreeBtn}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                )}
              </Popup>
            </div>
          </div>

          {/* Save & Continue */}
          <div className="row justify-content-center">
            <div className="col-md-3 text-center">
              <button
                className={styles.save_btn}
                onClick={handleSubmitInput1}
                disabled={!info || !inputTwo || !inputThree}
              >
                Save & Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TripOne;