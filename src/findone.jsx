import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const Findone = () => {
  const [data, setData] = useState(null)
  const { id } = useParams()
  useEffect(() => {
    const fetchData = async () => {
        const res = await axios.get(`http://localhost:8080/users/oneuser?${id}`)
        setData(res.data)
    }
    fetchData()
  }, [])

  if (!data) return <p>Loading...</p>
  console.log(">>>>",id)

  return (
    <div>
      <p>firstname : {data.firstname}</p>
      <p>lastname : {data.lastname}</p>
      <p>fathername : {data.fathername}</p>
      <p>mothername : {data.mathername}</p>
      <p>vilage : {data.vilage}</p>
      <p>city : {data.city}</p>
      <p>pincode : {data.pincode}</p>
      <p>state : {data.state}</p>
      <p>country : {data.country}</p>
      <p>age : {data.age}</p>
      <p>dob : {data.dob}</p>
      <p>email : {data.email}</p>
      <p>phone : {data.phone}</p>
      <p>aadhaarno : {data.aadhaarno}</p>
      <p>PANno : {data.PANno}</p>
      <p>gender : {data.gender}</p>
      <p>password : {data.password}</p>
      <hr />
    </div>
  )
}

export default Findone