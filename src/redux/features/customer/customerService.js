import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API_URL = `${BACKEND_URL}/api/customer/`;

// addCustomer
const addCustomer = async (customerData) => {
    // console.log(customerData)
    const response = await axios.post(`${API_URL}addCustomer`, customerData);
    return response.data;
}


const customerService = {
    addCustomer,
}

export default customerService;
