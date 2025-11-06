import React from 'react'
import './dashboard.css';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const Dashboard = () => {
  return (
    <div>
        <div className="admin-container">
          <Sidebar />
          <div className="admin-main">
          <Header />
          </div>
        </div>
    </div>
  )
}