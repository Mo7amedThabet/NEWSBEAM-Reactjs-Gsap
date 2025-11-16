import React from 'react'
import axios from 'axios'
import { useState,useEffect } from 'react'
import img1 from '../../assets/images/Screenshot 2025-11-11 022048.png'
import img2 from '../../assets/images/22.jpg'
import style from './Home.module.css'







export default function Home() {

    const [news,setNews]=useState([])



    async function News() {
        let{data}=await axios.get("https://newsapi.org/v2/everything?domains=wsj.com&apiKey=1aaf98e7185c4f14b11613b3fe968cf2")

        console.log(data.articles);

        setNews(data.articles)
        
        
    }




    useEffect(()=>{
        News()



    },[])






  return (
    <>
      <div className={`  ${style.all}`}>
        <div className={style.area}>
          <ul className={style.circles}>
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
          </ul>

          <br />
          <div className="container text-center ">
            <div className="row align-items-center">
              <div className="col-12 col-md-8 mb-4">
                <div
                  id="carouselExampleDark"
                  className="carousel carousel-light slide "
                >
                  <div className="carousel-indicators">
                    <button
                      type="button"
                      data-bs-target="#carouselExampleDark"
                      data-bs-slide-to="0"
                      className="active"
                      aria-current="true"
                      aria-label="Slide 1"
                    />
                    <button
                      type="button"
                      data-bs-target="#carouselExampleDark"
                      data-bs-slide-to="1"
                      aria-label="Slide 2"
                    />
                    <button
                      type="button"
                      data-bs-target="#carouselExampleDark"
                      data-bs-slide-to="2"
                      aria-label="Slide 3"
                    />
                  </div>

                  {news.length > 10 && (
                    <div className="carousel-inner rounded">
                      <div
                        className="carousel-item active "
                        data-bs-interval="3000"
                      >
                        <img
                          src={news[11].urlToImage}
                          className="d-block w-100 "
                          alt="slide1"
                        />
                        <div className="carousel-caption d-none d-md-block text-white">
                          <h5>{news[11].title}</h5>
                          <p>{news[11].description}</p>
                        </div>
                      </div>

                      <div className="carousel-item" data-bs-interval="3000">
                        <img
                          src={news[24].urlToImage}
                          className="d-block w-100"
                          alt="slide2"
                        />
                        <div className="carousel-caption d-none d-md-block text-white">
                          <h5>{news[24].title}</h5>
                          <p>{news[24].description}</p>
                        </div>
                      </div>

                      <div className="carousel-item">
                        <img
                          src={news[12].urlToImage}
                          className="d-block w-100"
                          alt="slide3"
                        />
                        <div className="carousel-caption d-none d-md-block text-white">
                          <h5>{news[12].title}</h5>
                          <p>{news[12].description}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#carouselExampleDark"
                    data-bs-slide="prev"
                  >
                    <span
                      className="carousel-control-prev-icon"
                      aria-hidden="true"
                    />
                    <span className="visually-hidden">Previous</span>
                  </button>

                  <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#carouselExampleDark"
                    data-bs-slide="next"
                  >
                    <span
                      className="carousel-control-next-icon"
                      aria-hidden="true"
                    />
                    <span className="visually-hidden">Next</span>
                  </button>
                </div>
              </div>

              {/* RIGHT SIDE – CARDS */}
              <div className="col-12 col-md-4 ">
                {news.length > 10 && (
                  <div className={`card mb-3 mt-3 ${style.customCard}`}>
                    <div className="row g-0">
                      <div className="col-md-4">
                        <img
                          src={news[16].urlToImage}
                          className="img-fluid rounded "
                          alt="..."
                        />
                      </div>
                      <div className="col-md-8">
                        <div className="card-body">
                          <h5 className="card-title">{news[16].title}</h5>
                          <p className="card-text text-truncate-multi">
                            {news[16].description}
                          </p>
                          <p className="card-text">
                            <small className="text-body-secondary">
                              Last updated 3 mins ago
                            </small>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {news.length > 10 && (
                  <div className={`card mb-3 mt-3 ${style.customCard}`}>
                    <div className="row g-0">
                      <div className="col-md-4">
                        <img
                          src={news[2].urlToImage}
                          className="img-fluid rounded "
                          alt="..."
                        />
                      </div>
                      <div className="col-md-8">
                        <div className="card-body">
                          <h5 className="card-title">{news[2].title}</h5>
                          <p className="card-text text-truncate-multi">
                            This is a wider card with supporting text...
                          </p>
                          <p className="card-text">
                            <small className="text-body-secondary">
                              Last updated 3 mins ago
                            </small>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>


          <br /><br /><br />

   <div className={`container ${style.sec2} bg-dark`}>

  <div className="title mb-1">
    <h2>All articles published by the Wall Street Journal in the last 6 months, sorted by recent first</h2>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aut, ab! </p>
  </div>
  <div className="row border bg-light">
    {/* news here */}
    {news.map((item,index)=><div className={`col-md-4 mb-4  ${style.hovcard}`} key={index}>
      <figure>
        {item.urlToImage? <img src={item.urlToImage} className="mb-2" alt />:<img src={img2} className="mb-2" alt />}
        
        <figcaption className={style.inside}>
             {item.source.name?  <h2 className="text-white">{item.author}</h2>: <h2 className="text-white">in London</h2>}  
         
        </figcaption>
        <figcaption className={style.outside}>
          <p className={`small  mb-0 ${style.textcolor}`}>{item.publishedAt}</p>
          <p className={style.textdesc}>{item.description}</p>
        </figcaption>
      </figure> 
    </div>)}
   

  </div>
</div>



    </>
  );
}
