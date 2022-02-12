import React from "react";
import { PaymentForm, CheckOutCard } from "../../components";
import { MainLayout } from "../../layouts/mainLayout";
import { Row, Col } from "antd";
import { useSelector } from "../../redux/hooks";
import { useDispatch } from "react-redux";
import { placeOrder } from "../../redux/slice/orderSlice";
import { clearShoppingCartItem } from "../../redux/slice/shoppingCartSlice";

export const PlaceOrderPage: React.FC = (props) => {

  const jwt = useSelector(s => s.signIn.token)
  const loading = useSelector(s => s.order.loading)
  const order = useSelector(s => s.order.currentOrder)
  const shoppingCartItems = useSelector(s => s.shoppingCart.items)

  const dispatch = useDispatch()

  return (
    <MainLayout>
      <Row>
        <Col span={12}>
          <PaymentForm />
        </Col>
        <Col span={12}>
          <CheckOutCard
            loading={loading}
            order={order}
            onCheckout={() => {
              dispatch(placeOrder({ jwt, orderId: order.id }))
              dispatch(clearShoppingCartItem({ jwt, itemIds: shoppingCartItems.map(s => s.id) }))
            }}
          />
        </Col>
      </Row>
    </MainLayout>
  );
};