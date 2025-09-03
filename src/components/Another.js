import React from 'react';
import "./Another.css";
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Another() {
    let antherdatas = [
        {id:1,img:"/images/80.png",link:"/skincare/serum",name:"سرم های پوستی"},
        {id:2,img:"/images/81.png",link:"/sunscreen",name:"ضد آفتاب"},
        {id:3,img:"/images/82.png",link:"landing/anxiety",name:"ضد استرس"},
        {id:4,img:"/images/83.png",link:"/zivaralat",name:"زیور آلات"},
        {id:5,img:"/images/84.png",link:"/hairmask",name:"مراقبت مو"},
        {id:6,img:"/images/85.png",link:"/mokammel",name:"مکمل پوست و مو"}
    ];

    return (
        <div className='another-page p-4'>
            <Container>
                <Row className="justify-content-center flex-wrap mt-4 g-0">
                    {antherdatas.map(item => (
                        <Col key={item.id} xs={4} sm={3} md={2} className="d-flex flex-column align-items-center mb-3">
                            <div className="circle">
                              <Link to={item.link}>  <img src={item.img} alt={item.name} /></Link>
                            </div>
                            <p className="circle-name mt-2">{item.name}</p>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    )
}
