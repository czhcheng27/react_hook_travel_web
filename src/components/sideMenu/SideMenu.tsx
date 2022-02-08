import React from 'react'
import { Menu } from "antd";

import styles from './SideMenu.module.css'
import { GifOutlined } from "@ant-design/icons";
import { sideMenuList } from './mockup';

export const SideMenu: React.FC = () => {
    return (
        <Menu mode="vertical" className={styles["side-menu"]}>
            {sideMenuList.map((m, index) => (
                <Menu.SubMenu
                    key={m.id}
                    // key={`side-menu-${index}`}
                    title={
                        <span>
                            <GifOutlined />
                            {m.title}
                        </span>
                    }
                >
                    {m.subMenu.map((sm, smindex) => (
                        <Menu.SubMenu
                            key={sm.id}
                            // key={`sub-menu-${smindex}`}
                            title={
                                <span>
                                    <GifOutlined />
                                    {sm.title}
                                </span>
                            }
                        >
                            {sm.subMenu.map((sms, smsindex) => (
                                <Menu.Item 
                                key={sms}
                                // key={`sub-sub-menu-${smsindex}`}
                                >
                                    <span>
                                        <GifOutlined />
                                        {sms}
                                    </span>
                                </Menu.Item>
                            ))}
                        </Menu.SubMenu>
                    ))}
                </Menu.SubMenu>
            ))}
        </Menu>
    )
}