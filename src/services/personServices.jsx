 import axios from 'axios'
 const API_URL = 'http://localhost:3000/persons';

 export const getPersons = async() => {
    const response = await axios.get(API_URL)
    return response.data;
 }

 export const createPerson= async(person) =>{
    const response =  await axios.post (API_URL, person);
    return response.data;

}

export const updatePerson = async (personId, person) => {
    const response = await axios.put(`${API_URL}/${personId}`, person );
    return response.data;

}

export const deletePerson = async(personId) => {
    const response = await axios.delete(`${API_URL}/${personId}` );
    return response.data;

}
