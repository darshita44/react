import React from 'react'
import {useParams} from 'react-router-dom'

const CourseDetail = () => {

    const param = useParams()
    console.log(param);
    console.log(param.id);
    

  return (
    <div>
      <h1>{param.id} course detail</h1>
    </div>
  )
}

export default CourseDetail
