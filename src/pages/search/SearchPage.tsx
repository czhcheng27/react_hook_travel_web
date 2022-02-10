import React, { useEffect } from "react";
import { Spin } from "antd";

import { FilterArea, Footer, Header, ProductList } from "../../components";
import styles from './SearchPage.module.css'
import { useSelector } from "../../redux/hooks";
import { useDispatch } from "react-redux";
import { useParams, useLocation } from "react-router-dom";
import { searchProduct } from "../../redux/slice/productSearchSlice";

export const SearchPage: React.FC = () => {
    const { keywords } = useParams();
  
    const loading = useSelector((state) => state.searchProduct.loading);
    const error = useSelector((s) => s.searchProduct.error);
    const pagination = useSelector((s) => s.searchProduct.pagination);
    const productList = useSelector((s) => s.searchProduct.data);
  
    const dispatch = useDispatch();
    const location = useLocation();
  
    useEffect(()=>{
      dispatch(searchProduct({nextPage:1, pageSize: 10, keywords}))
    },[location])
  
    const onPageChange = (nextPage, pageSize) =>{
      dispatch(searchProduct({nextPage, pageSize, keywords}))
    }
  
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
          }}
        />
      );
    }
    if (error) {
      return <div>网站出错：{error}</div>;
    }
    return (
        <>
            <Header />
            <div className={styles["page-content"]}>
                {/* 分类过滤器 */}
                <div className={styles["product-list-container"]}>
                    <FilterArea />
                </div>
                {/* 产品列表  */}
                <div className={styles["product-list-container"]}>
                    <ProductList
                        data={productList}
                        paging={pagination}
                        onPageChange={onPageChange}
                    />
                </div>
            </div>
            <Footer />
        </>

    )
}