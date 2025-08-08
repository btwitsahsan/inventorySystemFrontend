import React, { useState } from "react";
import "./Customers.scss";
import { useDispatch, useSelector } from "react-redux";
import { shortenText } from "../../utils";
import { addCustomer } from "../../redux/features/customer/customerSlice";

const Customers = () => {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.auth);
  const initialState = {
    name: "",
    email:"",
    phone: "",
    role: "",
    address: {
      address:  "",
      state:  "",
      country:  "",
    },
  };
  const [data, setData] = useState(initialState);

  

  

const handleInputChange = (e) => {
  const { name, value } = e.target;

  // Handle nested address fields
  if (["address", "state", "country"].includes(name)) {
    setData({
      ...data,
      address: {
        ...data.address,
        [name]: value,
      },
    });
  } else {
    setData({ ...data, [name]: value });
  }
};


  const saveData = async (e) => {
    e.preventDefault();
    const customerData = {
      name: data.name,
    email: data.email,
    phone: data.phone,
    address: {
      address: data.address.address,
      state: data.address.state,
      country: data.address.country,
      },
    };
  // console.log(customerData)
    await dispatch(addCustomer(customerData));
  };



  return (
    <section>
      <div className="container">
        <h1>Add Customers</h1>
        <div className="customer">
            {!isLoading && (
              <>
                <form onSubmit={saveData}>
                  <p>
                    <label>Name:</label>
                    <input
                    className="glass-effect"
                      type="text"
                      name="name"
                      value={data?.name}
                      onChange={handleInputChange}
                      required
                    />
                  </p>
                  <p>
                    <label>Email:</label>
                    <input
                    className="glass-effect"
                      type="email"
                      name="email"
                      value={data?.email}
                      onChange={handleInputChange}
                      
                    />
                  </p>
                  <p>
                    <label>Phone:</label>
                    <input
                    className="glass-effect"
                      type="text"
                      name="phone"
                      value={data?.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </p>
                  <p>
                    <label>Address:</label>
                    <input
                    className="glass-effect"
                      type="text"
                      name="address"
                      value={data?.address?.address}
                      onChange={handleInputChange}
                      required
                    />
                  </p>
                  <p>
                    <label>State:</label>
                    <input
                    className="glass-effect"
                      type="text"
                      name="state"
                      value={data?.address?.state}
                      onChange={handleInputChange}
                      required
                    />
                  </p>
                  <p>
                    <label>Country:</label>
                    <input
                    className="glass-effect"
                      type="text"
                      name="country"
                      value={data?.address?.country}
                      onChange={handleInputChange}
                      required
                    />
                  </p>
                  <button className="anmoBTN2 customerbtn">
                    Add Customer
                  </button>
                </form>
              </>
            )}
        </div>
      </div>
    </section>
  );
};

export const UserName = () =>{
  const {user} = useSelector((state)=> state.auth);

  const userName = user?.name || "...";
  
  return(
    <span style={{color: "orange"}}>Hi, { shortenText(userName, 9)} |</span>
  )
}


export default Customers;
