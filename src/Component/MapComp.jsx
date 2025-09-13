import React from "react";
function MapComp(){
    const data =[
        {   
            img:"https://miro.medium.com/1*V-Jp13LvtVc2IiY2fp4qYw.jpeg",
            title: "Web Development",
            description: "Learn to build modern websites and web applications using HTML, CSS, and JavaScript."
        },
        {
            img:"https://niltechedu.com/blog/wp-content/uploads/2021/11/python-programming-language.png",
            title: "Python Programming",
            description: "Master Python fundamentals and advanced concepts for data science, AI, and software development."
        },
        {
            img:"https://rms.koenig-solutions.com/Sync_data/CCE_Logo//2283-whatiscybersecurity.jpgL.jpg",
            title: "Cyber Security",
            description: "Understand security threats and learn ethical hacking techniques to protect systems."
        }
    ]
    return (
        <div className="container">
        <div>
        {data.map((value,i)=>(
            <div className="Card" key={i}> 
                <img className="box" src={value.img} alt="" width='300px'height='150px' ></img>
                <h1>Hello {value.title}</h1>
                <p>{value.description}</p>
            </div>
        ))}
        </div>
        </div>
    )
}   
export default MapComp;
