import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Login Page with form sign in filed create
let LoginPage = ({ setAuthenticated }) => {
  let [username, setUsername] = useState('');
  let [password, setPassword] = useState('');
  let navigate = useNavigate();

  // Create State in Password = Hide/Show 
  let [show, setShow] = useState(false);


  // This is login password is current to private page display
  let handleLogin = () => {
    // Here you can add logic for actual authentication, for now we just check a simple condition
    if (username === 'user' && password === '12345') {
      setAuthenticated(true);
      navigate('/shop'); // Redirect to the protected page
    } else {
      alert('Invalid credentials');
    }
  }

  return (
    <>
      {/* <!-- contact section --> */}

      <section className="contact_section" style={{ padding: '3% 3%' }}>
        <div className="container px-0">
          <div className="heading_container ">
            <h2 className="" style={{ textAlign: 'center' }}>
              Login Form
            </h2>
          </div>
        </div>

        <div className="container container-bg">
          <div className="row">
            <div className="offset-md-2 col-md-12 col-lg-8 px-0 p-5">
              <div>
                <input type="text" name="username" value={username} onChange={(e) => setUsername(e.target.value)}
                  placeholder="User Name" />
              </div>

              <div>
                <input type={show ? 'text' : 'password'} name="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

                <i className="Pass-stl" onClick={() => setShow(!show)}>
                  {show ? <i class="fa fa-eye" aria-hidden="true"></i> : <i class="fa fa-eye-slash"></i>}
                </i>
              </div>

              <div className="d-flex ">
                <button onClick={handleLogin}>
                  SEND
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* <!-- end contact section --> */}
    </>
  );
}

export default LoginPage;