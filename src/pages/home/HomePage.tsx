import React, { Component } from 'react'
import { Col, Row, Typography, Spin } from 'antd';
import {
    Header,
    Footer,
    SideMenu,
    Carousel,
    ProductCollection,
    BusinessPartners,
} from '../../components'
import axios from 'axios';
import { WithTranslation, withTranslation } from 'react-i18next';
import { connect } from 'react-redux';

import sideImage from '../../assets/images/sider_2019_12-09.png';
import sideImage2 from '../../assets/images/../../assets/images/sider_2019_02-04.png';
import sideImage3 from '../../assets/images/sider_2019_02-04-2.png';
import styles from './HomePage.module.css'
import {recommendProductStart, recommendProductSuccess, recommendProductFail} from '../../redux/actions'
import { RootReducer, RootState } from '../../redux/store'


// interface State {
//     loading: boolean;
//     error: string | null;
//     productList: any[];
// }

type PropsType = WithTranslation & RootState & RootReducer;

class HomePageComponent extends React.Component<PropsType> {

    // constructor(props) {
    //     super(props);
    //     this.state = {
    //         loading: true,
    //         error: null,
    //         productList: [],
    //     };
    // }

    async componentDidMount() {
        this.props.recommendProductStart()
        try {
            const { data } = await axios.get('http://123.56.149.216:8080/api/productCollections')

        this.props.recommendProductSuccess(data)
        } catch (error: any) {
            this.props.recommendProductFail(error.message)
        }  
    }

    render() {

        const { t } = this.props

        const {loading, error, productList} = this.props.recommondProducts

        if (loading) {
            return (
              <Spin
                size="large"
                style={{
                  marginTop: 200,
                  marginBottom: 200,
                  marginLeft: "auto",
                  marginRight: "auto",
                  width: "100%",
                  height: '100%'
                }}
              />
            );
          }

        if(error){
            return <div>网站出错：{error}</div>
        }
        return (
            <div>
                <Header />
                <div className={styles['page-content']}>
                    <Row style={{ marginTop: 20 }}>
                        <Col span={6}>
                            <SideMenu />
                        </Col>
                        <Col span={18}>
                            <Carousel />
                        </Col>
                    </Row>
                    <ProductCollection
                        title={
                            <Typography.Title level={3} type="warning">
                                {t("home_page.hot_recommended")}
                            </Typography.Title>
                        }
                        sideImage={sideImage}
                        products={productList[0].touristRoutes}
                    />
                    <ProductCollection
                        title={
                            <Typography.Title level={3} type="danger">
                                {t("home_page.new_arrival")}
                            </Typography.Title>
                        }
                        sideImage={sideImage2}
                        products={productList[1].touristRoutes}
                    />
                    <ProductCollection
                        title={
                            <Typography.Title level={3} type="success">
                                {t("home_page.domestic_travel")}
                            </Typography.Title>
                        }
                        sideImage={sideImage3}
                        products={productList[2].touristRoutes}
                    />
                    <BusinessPartners />
                </div>
                <Footer />
            </div>
        )
    }
}

export const HomePage = connect(
    (state: RootState) => ({recommondProducts: state.recommondProducts}),
    {recommendProductStart, recommendProductSuccess, recommendProductFail}
)(withTranslation()(HomePageComponent))