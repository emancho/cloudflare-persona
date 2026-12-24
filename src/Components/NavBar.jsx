//== React Libs
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
//== Material UI
import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
//== CSS
import '../App.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Me' },
  { to: '/contact', label: 'Contact Me' },
  { to: '/projects', label: 'Projects' },
  { to: '/radio', label: 'Radio' },
  { to: '/crochet', label: 'Crochet' },
];

/*
Component Description:
    NavBar :- This component represents the navigation bar that redirects to any of the pages on the website.
*/

function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <nav className="navbar">
      <ul className="nav-links">
        {navLinks.map(({ to, label }) => (
          <li key={to}>
            <Link to={to} className="nav-item">
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="nav-hamburger"
        aria-label="Open navigation menu"
        aria-expanded={mobileMenuOpen}
        onClick={() => setMobileMenuOpen(true)}
      >
        <MenuIcon />
      </button>

      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={closeMobileMenu}
        sx={{
          '& .MuiDrawer-paper': {
            width: 260,
            backgroundColor: '#333',
            color: 'white',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            sx={{ color: 'white' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          {navLinks.map(({ to, label }) => (
            <ListItem key={to} disablePadding>
              <ListItemButton
                component={Link}
                to={to}
                onClick={closeMobileMenu}
                sx={{
                  color: 'white',
                  justifyContent: 'center',
                  py: 1.5,
                  '&:hover': {
                    backgroundColor: '#ddd',
                    color: 'black',
                  },
                }}
              >
                <ListItemText primary={label} sx={{ textAlign: 'center' }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </nav>
  );
}

export default NavBar;
