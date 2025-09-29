import React, { useContext, useEffect, useRef, useState } from "react";
import axiosClient from "./axios-client";
import { Link } from "react-router-dom";
import {FadeLoader} from "react-spinners"; // import FadeLoader
import "../styles/users.css"
import { useStateContext } from "../contexts/ContextProvider";

export default function Users() {
  const {notification, setNotification} = useStateContext();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const sleep = (t) => new Promise((resolve) => setTimeout(resolve, t));
    useEffect(() => {
        if (notification){
          sleep(5000).then(() => setNotification(""));
          ;
        }
        getUsers();
    }, []);


    const getUsers = async () => {
        try {
            setLoading(true);
            await sleep(2000);
            setLoading(false);
            const { data } = await axiosClient.get("/users");
            setUsers(data.data);
        } catch (error) {
            // setLoading(false);
            console.error(error);
        }
    };

    const onDelete = async (U) => {
      if (!window.confirm("Are you sure you want to delete this user?")){
        return;
      }
      try {
        
        setLoading(true);
        await axiosClient.delete(`/users/${U.id}`);
        await new Promise(resolve => setTimeout(resolve, 2000));
        setLoading(false);
        setUsers(users.filter((user) => user.id != U.id))
      } catch (error) {
        setLoading(false);
        console.error(error)
        
      }
    }

    return (
        <div className="container">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <h1>Users List</h1>
                <Link to="create" className="btn-add_">Create user</Link>
            </div>

            {notification && 
              <ul className="notification">
                <li> {notification} </li>
              </ul>
            }

            <div className="card animated fadeInDownCard">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Created at</th>
                    <th>Action</th>
                  </tr>
                </thead>
                {loading &&
                <tbody>
                  <tr>
                    <td colSpan={5}>
                      <div  style={{display: "flex", justifyContent: "center"}}>
                      <FadeLoader color="#3498db" height={10} radius={1} margin={0} />
                      </div>
                    </td>
                  </tr>
                </tbody>}
                <tbody>
                  {users.map(user => {
                    return (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.created_at}</td>
                        <td>
                          <Link to={`/users/${user.id}`} className="create">Edit</Link>
                          <button onClick={() => onDelete(user)} className="btn-del">Delete</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
        </div>
    );
}
