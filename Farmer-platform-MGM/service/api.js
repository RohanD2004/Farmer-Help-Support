import axios from 'axios';
const url = "http://localhost:8001"


export const chatmodelapi = async (data) => {

    const token = localStorage.getItem("token");

    try {

        const response = await axios.post(
            `${url}/storemsg`,
            { data }, // Request body
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        return response;

    } catch (error) {
        return error;
    }
};


// calling api for yeild prediction
export const yeildPrediction = async (data) => {

    const token = localStorage.getItem("token");

    try {

        const response = await axios.post(
            `${url}/yeildprediction`,
            { data }, // Request body
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        return response;

    } catch (error) {
        return error;
    }
};


//calling api for crop recommendation
export const croprecommendation = async (data) => {

    const token = localStorage.getItem("token");

    try {

        const response = await axios.post(
            `${url}/croprecommend`,
            { data }, // Request body
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        return response;

    } catch (error) {
        return error;
    }
};


//calling api for thr fertilizerprediction
export const fertilizerprediction = async (data) => {

    const token = localStorage.getItem("token");

    try {

        const response = await axios.post(
            `${url}/fertilizerprediction`,
            { data }, // Request body
            {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        return response;

    } catch (error) {
        return error;
    }
};
