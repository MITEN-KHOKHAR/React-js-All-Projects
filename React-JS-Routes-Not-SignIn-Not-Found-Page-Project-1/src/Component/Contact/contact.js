import React, { useState } from "react";


function Contact(){

    let [formdata,setformData] = useState({
      Name:'',
      Email:'',
      Number:'',
      Message:'',
    });

    let InputChange=(e)=>{
      let  {name,value} =e.target;
      setformData((prevdata)=>({
          ...prevdata,formdata,
          [name]:value,
      }));
    };



  
    return(
    <>
    {/* <!-- start contact section --> */}
<section className="contact_section" style={{padding:'3% 3%'}}>
  <div className="container px-0">
    <div className="heading_container ">
      <h2 className="">
        Contact Us
      </h2>
    </div>
  </div>
  <div className="container container-bg">
    <div className="row">
      <div className="col-lg-7 col-md-6 px-0">
        <div className="map_container">
          <div className="map-responsive">
          <iframe src="https://www.google.com/maps/embed/v1/place?key=AIzaSyA0s1a7phLN0iaD6-UE7m4qP-z21pH0eSc&q=Eiffel+Tower+Paris+France" width="600" height="300" frameborder="0" style={{ border:'0', width:'100%', height:'100%'}} allowfullscreen></iframe>
          </div>
        </div>
      </div>
      <div className="col-md-6 col-lg-5 px-0">
        <form >
          <div>
            <input type="text" name="Name" value={formdata.name} placeholder="Entery Full Name" onChange={InputChange} />
          </div>
          <div>
            <input type="email" name="Email" value={formdata.Email} onChange={InputChange} placeholder="Enter your@Email.com" />
          </div>
          <div>
      
            <input type="number" name="Number" onChange={InputChange} placeholder="Phone" value={formdata.Number} />
          </div>
          <div>
            <input type="text" name="Message" value={formdata.Message} onChange={InputChange} className="message-box" placeholder="Message" />
          </div>

          <div className="d-flex">
            <button>
              SEND
            </button>
          </div>

        </form>
      </div>
    </div>
  </div>
</section>
{/* <!-- end contact section --> */}
    </>
    );   
}

export default Contact;