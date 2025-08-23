 import React from 'react';
    
    function Loading() {
      return (
          <div className="myload-style">
              <div><h1 align="center">Loading</h1></div>
              <div className="loader-container">
                  <div class="spinner-grow text-primary" role="status">
                      <span class="visually-hidden"></span>
                  </div>
                  <div class="spinner-grow text-secondary" role="status">
                      <span class="visually-hidden"></span>
                  </div>
                  <div class="spinner-grow text-success" role="status">
                      <span class="visually-hidden"></span>
                  </div>
                  <div class="spinner-grow text-danger" role="status">
                      <span class="visually-hidden"></span>
                  </div>
                  <div class="spinner-grow text-warning" role="status">
                      <span class="visually-hidden"></span>
                  </div>
                  <div class="spinner-grow text-info" role="status">
                      <span class="visually-hidden"></span>
                  </div>
              </div>
          </div>
      );
    }
    
    export default Loading;