import React from 'react'
import { Layout, Typography, Input, Menu, Dropdown, Button } from 'antd'

import styles from './Header.module.css'
import logo from '../../assets/logo.svg'
import { GlobalOutlined } from "@ant-design/icons";
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useSelector } from '../../redux/hooks';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { changeLanguage } from '../../redux/actions';

export const Header: React.FC = () => {

    const language = useSelector(state => state.changeLanguage.language)
    const languageList = useSelector(state => state.changeLanguage.languageList)

    const dispatch = useDispatch()

    const { t } = useTranslation()

    const navigate = useNavigate()
    // const params = useParams()
    // const location = useLocation()

    const menuClickHandler = (e) => {
        console.log(e);
        dispatch(changeLanguage(e.key));
    }

    return (
        <div className={styles['app-header']}>

            <div className={styles['top-header']}>
                <Typography.Text>{t("header.slogan")}</Typography.Text>
                <Dropdown.Button
                    style={{ marginLeft: 15 }}
                    overlay={
                        <Menu onClick={menuClickHandler}>
                            {
                                languageList.map((lang) => (
                                    <Menu.Item key={lang.code}>{lang.name}</Menu.Item>
                                ))
                            }
                        </Menu>
                    }
                    icon={<GlobalOutlined />}
                >
                    {language === 'en' ? 'English' : '中文'}

                </Dropdown.Button>
                <Button.Group className={styles["button-group"]}>
                    <Button onClick={() => navigate('/register')} >{t("header.register")}</Button>
                    <Button onClick={() => navigate('/signin')} >{t("header.signin")}</Button>
                </Button.Group>
            </div>

            <Layout.Header className={styles['main-header']}>
                <Link to={'/'}>
                    <img src={logo} alt='logo' className={styles['App-logo']} />
                    <Typography.Title level={3} className={styles.title} >{t("header.title")}</Typography.Title>
                </Link>

                <Input.Search
                    className={styles['search-input']}
                    placeholder='请输入旅游目的地，主题或关键字'
                    onSearch={(keywords) => {
                        navigate('/search/' + keywords)
                        // console.log(keywords);
                    }}
                />
            </Layout.Header>

            <Menu mode={"horizontal"} className={styles["main-menu"]}>
                <Menu.Item key="1"> {t("header.home_page")} </Menu.Item>
                <Menu.Item key="2"> {t("header.weekend")} </Menu.Item>
                <Menu.Item key="3"> {t("header.group")} </Menu.Item>
                <Menu.Item key="4"> {t("header.backpack")} </Menu.Item>
                <Menu.Item key="5"> {t("header.private")} </Menu.Item>
                <Menu.Item key="6"> {t("header.cruise")} </Menu.Item>
                <Menu.Item key="7"> {t("header.hotel")} </Menu.Item>
                <Menu.Item key="8"> {t("header.local")} </Menu.Item>
                <Menu.Item key="9"> {t("header.theme")} </Menu.Item>
                <Menu.Item key="10"> {t("header.custom")} </Menu.Item>
                <Menu.Item key="11"> {t("header.study")} </Menu.Item>
                <Menu.Item key="12"> {t("header.visa")} </Menu.Item>
                <Menu.Item key="13"> {t("header.enterprise")} </Menu.Item>
                <Menu.Item key="14"> {t("header.high_end")} </Menu.Item>
                <Menu.Item key="15"> {t("header.outdoor")} </Menu.Item>
                <Menu.Item key="16"> {t("header.insurance")} </Menu.Item>
            </Menu>
        </div>
    )
}