import React from 'react';
import "./Porforosh.css";
import { Container, Carousel, Row, Col, Card } from 'react-bootstrap';
import useAxiosUrl from "../useAxiosUrl";
import { Link } from 'react-router-dom';

export default function Porforosh() {
    const allproducts = useAxiosUrl("http://localhost:3000/products");
    
    if (!allproducts || allproducts.length === 0) {
        return <p style={{ margin: "50px" }}>در حال دریافت محصولات...</p>;
    }

    let porforoshpro = allproducts.filter(p => p.sale > 500);

    // گروه‌بندی محصولات در هر صفحه 4 تایی
    const chunkSize = 4;
    const slides = [];
    for (let i = 0; i < porforoshpro.length; i += chunkSize) {
        slides.push(porforoshpro.slice(i, i + chunkSize));
    }

    return (
        <div className='porforosh-page'>
            <h3 style={{margin:"50px"}}>پرفروش ترین ها</h3>
            <Container>
                <Carousel  controls={true} indicators={false}>
                    {slides.map((group, index) => (
                        <Carousel.Item key={index}>
                            <Row>
                                {group.map(product => (
                                <Col key={product.id} md={3}>
                                <Link to={`/product/${product.id}`} className="product-link">
                                    <Card>
                                        <Card.Img 
                                            variant="top" 
                                            src={product.image} 
                                            style={{ height: "150px", objectFit: "cover" }}
                                        />
                                        <Card.Body>
                                            <Card.Title style={{ fontSize: "14px" }}>{product.name}</Card.Title>
                                            <Card.Text style={{ fontSize: "12px" }}>
                                                فروش: {product.sale} <br />
                                                تخفیف: {product.discount ? product.discount + "%" : "ندارد"} <br />
                                                توضیح: {product.description ? product.description : "بدون توضیح"}
                                            </Card.Text>
                                        </Card.Body>
                                    </Card>
                                </Link>
                            </Col>
                            
                                ))}
                            </Row>
                        </Carousel.Item>
                    ))}
                </Carousel>
            </Container>
        </div>
    );
}
