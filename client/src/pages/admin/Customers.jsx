import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { axiosPrivate } from "../../axios";



function Customers() {

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);


  // GET USERS
  const fetchUsers = async () => {
    try {

      const response = await axiosPrivate.get(
        "http://localhost:5000/auth/users"
      );

      setUsers(response.data);

    } catch (error) {
      console.log(error);
    }
  };


  useEffect(() => {
    fetchUsers();
  }, []);


  // SHOW USER DETAILS
  const handleShow = async (id) => {

    try {

      const response = await axiosPrivate.get(
        `http://localhost:5000/auth/users/${id}`
      );

      setSelectedUser(response.data);
      setShowModal(true);

    } catch (error) {
      console.log(error);
    }

  };


  // BLOCK / UNBLOCK
  const handleBlock = async (id) => {

    try {

      await axiosPrivate.put(
        `http://localhost:5000/auth/users/${id}/block`
      );

      // Refresh user list
      fetchUsers();

    } catch (error) {
      console.log(error);
    }

  };


  // CLOSE MODAL
  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };


  return (

    <div className="adform">
      
      <div className="user-container"><div className="user-header">

        <h1>User List</h1>

        <p>
          Manage registered customer accounts and status
        </p>

      </div>


      <div className="user-table-container">

        <table className="user-table">

          <thead>

            <tr>

              <th>NAME</th>

              <th>PHONE</th>

              <th>EMAIL</th>

              <th>ACTIONS</th>

              <th>STATUS</th>

            </tr>

          </thead>


          <tbody>

            {users.map((user) => (

              <tr key={user._id}>

                
                  <td>
  User {users.findIndex((u) => u._id === user._id) + 1}
</td>
                

                <td>
                  {user.phone || "Not added"}
                </td>

                <td>
                  {user.email}
                </td>


                <td>

                  <button
                    className="show-btn"
                    onClick={() => handleShow(user._id)}
                  >
                    ◉ &nbsp; Show
                  </button>

                </td>


                <td>

                  <button
                    className={
                      user.isBlocked
                        ? "unblock-btn"
                        : "block-btn"
                    }
                    onClick={() => handleBlock(user._id)}
                  >

                    {user.isBlocked
                      ? "Unblock"
                      : "Block"}

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* USER DETAILS MODAL */}

      {showModal && selectedUser && (

        <div
          className="order-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="user-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">

              <h2>User Details</h2>

              <button
                className="close-btn"
                onClick={closeModal}
              >
                ×
              </button>

            </div>


            <div className="user-details">

              <div className="detail-item">

                <label>FULL NAME</label>

                <p>
                  {selectedUser.name}
                </p>

              </div>


              <div className="detail-item">

                <label>EMAIL ADDRESS</label>

                <p>
                  {selectedUser.email}
                </p>

              </div>


              <div className="detail-item">

                <label>PHONE NUMBER</label>

                <p>
                  {selectedUser.phone || "Not added"}
                </p>

              </div>


              <div className="detail-row">

                <div className="detail-item">

                  <label>ACCOUNT STATUS</label>

                  <span
                    className={
                      selectedUser.isBlocked
                        ? "status blocked"
                        : "status active"
                    }
                  >
                    {selectedUser.isBlocked
                      ? "Blocked"
                      : "Active"}
                  </span>

                </div>


                <div className="detail-item">

                  <label>ROLE</label>

                  <span className="role">
                    {selectedUser.role}
                  </span>

                </div>

              </div>


              <div className="detail-item">

                <label>JOINED DATE</label>

                <p>

                  {selectedUser.createdAt
                    ? new Date(
                        selectedUser.createdAt
                      ).toLocaleString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })
                    : "Not available"}

                </p>

              </div>

            </div>


            <div className="modal-footer">

              <button
                className="close-modal-btn"
                onClick={closeModal}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}
    </div>
    </div>

  );
}

export default Customers;