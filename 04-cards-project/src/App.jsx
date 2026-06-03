import React from 'react'

import Card from './components/card';
import User from './components/user';
const App = () => {
const jobs = [
  {
    brandLogo: "https://imgs.search.brave.com/w1AApvb2MwUmLILNaEl4K2qXrqoQtKDoNfCiKJy4LA4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzljLzg4/L2YyLzljODhmMmUy/M2NkMDNhNThiOTg4/NjlmODU5NWEyNzc1/LmpwZw",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$35/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/o3zClY55qgQqp3tH7V3D-PXHU7wdhUa-darEcdGurZE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAxNC8w/MS8wMi8yMy8zMC9t/aWNyb3NvZnQtMjM3/ODQzXzY0MC5wbmc",
    companyName: "Microsoft",
    datePosted: "2 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$50/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/Vb4WZU_m2bMKOM4btgIw5ibTx3jtcRVjp-iqw2ddFPY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mYWJy/aWticmFuZHMuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy9BbWF6/b24tTG9nby02LTEy/MDB4NzUwLnBuZw",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/iWP4L9rmW2xsY8avjqyYnzhbJBtqRGgSmZUgvsep8ho/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sb2dv/ZGl4LmNvbS9sb2dv/LzIyMDk0OTcucG5n",
    companyName: "Netflix",
    datePosted: "3 days ago",
    post: "Backend Developer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$60/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/vIXMhvwrO1IvlI6AQJuo5B3QGgHq-FwDpSg4OxlD_54/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL3RodW1icy82/MWZhZTJkMzk1ZTZj/YTAwMDQ3YjRmMTIu/cG5n",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$45/hr",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/17Z08VaemRypEXW6ZoaC2OUFu3e5iT08tP7EURsEw9Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9mYWJy/aWticmFuZHMuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy9BZG9i/ZS1Mb2dvLUhpc3Rv/cnktNC0xMjAweDc1/MC5wbmc",
    companyName: "Adobe",
    datePosted: "2 weeks ago",
    post: "Product Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$30/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/gb8rr1BRSwTrcvVhdDzNCvI7DoZFMlObtWD-ysl3YnI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvc3Bv/dGlmeS1uZW9uLWdy/ZWVuLXN3OHRkNDUz/dWg0MGswajcuanBn",
    companyName: "Spotify",
    datePosted: "6 days ago",
    post: "Mobile App Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/tvZ2qAnu_1xOBpYAMluo6UvIkVTRqLh4zLhWQ8whuDM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by8zZC1yZW5kZXIt/dWJlci1sb2dvLWds/b3NzeS10cmFuc2x1/Y2VudC1ibGFjay1m/bG9hdGluZy1zbGVl/ay00NS1kZWdyZWUt/YW5nbGUtbmVvbi13/aGl0ZS1vdXRfMTAy/MDQ5NS03ODE5MTUu/anBnP3NlbXQ9YWlz/X2h5YnJpZCZ3PTc0/MCZxPTgw",
    companyName: "Uber",
    datePosted: "3 weeks ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hr",
    location: "Gurugram, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/eZqL5uTPIZmT7JMq3yqpIpfj2t9dqHGmx9Bj-zqpwUg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9haXJi/bmItdXNpbmctbW9i/aWxlLWFwcC1wcmFn/dWUtY3plY2gtcmVw/dWJsaWMtanVuZS1w/aG90by1oYW5kLWhv/bGRpbmctcGhvbmUt/bG9nby1zY3JlZW4t/cHJhZ3VlLWNpdHkt/YmFja2dyb3VuZC05/NDk5OTQyMi5qcGc",
    companyName: "Airbnb",
    datePosted: "4 days ago",
    post: "Node.js Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$38/hr",
    location: "Kolkata, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/eZwfEQmTjiA7z8TiPUOjV20Kq49TfVccebEiJ9Hu-Gs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/aWNvbnM4LmNvbS9j/b29sLzEyMDAvbGlu/a2VkaW4uanBn",
    companyName: "LinkedIn",
    datePosted: "10 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Ahmedabad, India"
  }
];
console.log(jobs);

  return (
    <div className="parent">
        {jobs.map(function(ele){
          return <Card company={ele.companyName} logo={ele.brandLogo} datePosted={ele.datePosted} post={ele.post} tag1={ele.tag1} tag2={ele.tag2} pay={ele.pay} location={ele.location} />
        })}
        


    </div>
  )
}

export default App