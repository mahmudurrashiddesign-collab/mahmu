import React from "react";
import { Link } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.copyright}>Copyright © Smartcare. All Rights Reserved</div>
      
      <div style={styles.gridContainer}>
        {/* Left Column - Company */}
        <div style={styles.column}>
          <div style={styles.columnHeader}>Company</div>
          <ul style={styles.linkList}>
            {["About", "Contact us", "Careers", "Culture", "Blog"].map((item) => (
              <li key={item} style={styles.listItem}>
                <span style={styles.bullet}></span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column - Support */}
        <div style={styles.column}>
          <div style={styles.columnHeader}>Support</div>
          <ul style={styles.linkList}>
            {["Getting started", "Help center", "Server status", "Report a bug", "Chat support"].map((item) => (
              <li key={item} style={styles.listItem}>
                <span style={styles.bullet}></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#f5f7fa',
    padding: '32px 24px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: '#333',
    borderTop: '1px solid #e4e7eb',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  copyright: {
    textAlign: 'center',
    fontSize: '14px',
    color: '#666',
    paddingBottom: '24px',
    borderBottom: '1px solid #e4e7eb',
    marginBottom: '24px',
  },
  gridContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '40px',
  },
  column: {
    flex: '1',
    minWidth: '200px',
  },
  columnHeader: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#1a1a1a',
    paddingLeft: '12px',
  },
  linkList: {
    listStyle: 'none',
    padding: '0',
    margin: '0',
  },
  listItem: {
    marginBottom: '12px',
    fontSize: '15px',
    color: '#4d4d4d',
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'color 0.2s ease',
    '&:hover': {
      color: '#0066cc',
    }
  },
  bullet: {
    display: 'inline-block',
    width: '4px',
    height: '4px',
    backgroundColor: '#999',
    borderRadius: '50%',
    marginRight: '8px',
  }
};

export default Footer;