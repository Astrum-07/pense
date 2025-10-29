import React from "react";

const Choose = () => {
  return (
    <div>
      <section className="choose_big">
        <div className="container">
          <div className="choose_parent">
            <h3 className="choose_h3">Choose your flexible plan.</h3>

            <div className="choose_bot">
              <div className="choose_box">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 6H17V4C17 2.89 16.11 2 15 2H9C7.89 2 7 2.89 7 4V6H4C2.89 6 2 6.89 2 8V19C2 20.11 2.89 21 4 21H20C21.11 21 22 20.11 22 19V8C22 6.89 21.11 6 20 6ZM9 4H15V6H9V4ZM20 19H4V17H20V19ZM20 14H4V8H7V10H9V8H15V10H17V8H20V14Z"
                    fill="#3EC1F3"
                  />
                </svg>

                <h4>Starter Plan</h4>
                <p><i class="fa-solid fa-check"></i>Store unlimited data</p>
                <p><i class="fa-solid fa-check"></i>Export to pdf, xls, csv</p>
                <p><i class="fa-solid fa-check"></i>Cloud server support</p>

                    <p className="price">$9.99/ <span className="year">year</span></p>
                    <p className="up">up to 3 user + 1.99 per user</p>

                    <button className="cho_btn">Get this<i class="fa-solid fa-right-long"></i></button>
              </div>

                <div className="choose_box">
                <svg width="20" height="19" viewBox="0 0 20 19" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M18 4.00101H15.82C15.93 3.69101 16 3.35101 16 3.00101C16.0011 2.35584 15.7939 1.72755 15.4092 1.20961C15.0245 0.691666 14.4829 0.311743 13.8649 0.126353C13.2469 -0.0590374 12.5856 -0.0399889 11.9794 0.180665C11.3731 0.401318 10.8542 0.811787 10.5 1.35101L10 2.02101L9.5 1.34101C8.96 0.541014 8.05 0.00101409 7 0.00101409C5.34 0.00101409 4 1.34101 4 3.00101C4 3.35101 4.07 3.69101 4.18 4.00101H2C0.89 4.00101 0.00999999 4.89101 0.00999999 6.00101L0 17.001C0 18.111 0.89 19.001 2 19.001H18C19.11 19.001 20 18.111 20 17.001V6.00101C20 4.89101 19.11 4.00101 18 4.00101ZM13 2.00101C13.55 2.00101 14 2.45101 14 3.00101C14 3.55101 13.55 4.00101 13 4.00101C12.45 4.00101 12 3.55101 12 3.00101C12 2.45101 12.45 2.00101 13 2.00101ZM7 2.00101C7.55 2.00101 8 2.45101 8 3.00101C8 3.55101 7.55 4.00101 7 4.00101C6.45 4.00101 6 3.55101 6 3.00101C6 2.45101 6.45 2.00101 7 2.00101ZM18 17.001H2V15.001H18V17.001ZM18 12.001H2V6.00101H7.08L5 8.83101L6.62 10.001L10 5.40101L13.38 10.001L15 8.83101L12.92 6.00101H18V12.001Z" fill="#FF7235" />
</svg>

                <h4>Sliver Plan</h4>
                <p><i class="fa-solid fa-check"></i>Store unlimited data</p>
                <p><i class="fa-solid fa-check"></i>Export to pdf, xls, csv</p>
                <p><i class="fa-solid fa-check"></i>Cloud server support</p>

                    <p className="price">$19.99/ <span className="year">year</span></p>
                    <p className="up">up to 3 user + 1.99 per user</p>

                    <button className="cho_btn">Get this<i class="fa-solid fa-right-long"></i></button>
              </div>

                <div className="choose_box">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 2H4C2.89 2 2 2.89 2 4V15C2 16.11 2.89 17 4 17H8V22L12 20L16 22V17H20C21.11 17 22 16.11 22 15V4C22 2.89 21.11 2 20 2ZM20 15H4V13H20V15ZM20 10H4V5C4 4.45 4.45 4 5 4H19C19.55 4 20 4.45 20 5V10Z" fill="#4D12EE" />
</svg>

                <h4>Diamond Plan</h4>
                <p><i class="fa-solid fa-check"></i>Store unlimited data</p>
                <p><i class="fa-solid fa-check"></i>Export to pdf, xls, csv</p>
                <p><i class="fa-solid fa-check"></i>Cloud server support</p>

                    <p className="price">$29.99/ <span className="year">year</span></p>
                    <p className="up">up to 3 user + 1.99 per user</p>

                    <button className="cho_btn">Get this<i class="fa-solid fa-right-long"></i></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Choose;
