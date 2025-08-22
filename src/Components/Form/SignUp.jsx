import React, { useState } from 'react';
import { Box, Paper, TextField, Typography, Button } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useDispatch, useSelector } from 'react-redux';
import { signupUser } from '../../store/slice/authSlice';

const SignUp = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((s) => s.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSignUp = async (e) => {
    e.preventDefault();
    const action = await dispatch(signupUser({ name, email, password }));

    if (signupUser.fulfilled.match(action)) {
      Swal.fire({
        icon: 'success',
        title: 'Account created successfully!',
        confirmButtonColor: '#3085d6'
      }).then(() => navigate('/login'));
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Sign up failed',
        text: action.payload || 'Something went wrong',
        confirmButtonColor: '#d33'
      });
    }
  };

  return (
    <Box
      sx={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(to right, #1e3c72, #2a5298)',
        px: 2
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: { xs: '100%', sm: '400px' },
          borderRadius: 3,
          textAlign: 'center',
          backgroundColor: 'rgba(255,255,255,0.95)'
        }}
      >
        <Typography
          variant="h5"
          sx={{ mb: 3, fontWeight: 'bold', color: '#2a5298' }}
        >
          Create Account
        </Typography>

        <form onSubmit={handleSignUp}>
          <TextField
            fullWidth
            label="Full Name"
            type="text"
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{
              mt: 3,
              background: 'linear-gradient(90deg, #1976d2, #42a5f5)',
              fontWeight: 'bold',
              '&:hover': { background: 'linear-gradient(90deg, #1565c0, #1e88e5)' }
            }}
          >
            {loading ? 'Signing up...' : 'Sign Up'}
          </Button>
        </form>

        <Typography variant="body2" sx={{ mt: 2 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#2a5298', fontWeight: 'bold', textDecoration: 'none' }}>
            Log In
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default SignUp;
