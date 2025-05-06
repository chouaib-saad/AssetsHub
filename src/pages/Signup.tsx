import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const SignupPage = () => {
  const { signup, authError } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

    // SignupPage.tsx
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
    
        if (!username.trim()) {
        toast.error('Username is required.');
        setLoading(false);
        return;
        }
    
        if (!email || !password || !confirmPassword) {
        toast.error('All fields are required.');
        setLoading(false);
        return;
        }
    
        if (password !== confirmPassword) {
        toast.error('Passwords do not match.');
        setLoading(false);
        return;
        }
    
        if (password.length < 6) {
        toast.error('Password must be at least 6 characters.');
        setLoading(false);
        return;
        }
    
        try {
        await signup(email, password, username);
        toast.success(`Account created, Welcome ${username} !`);
        navigate('/');
        } catch (err: any) {
        let errorMsg = authError || err?.message || 'Failed to create an account.';
        if (errorMsg.includes('auth/email-already-in-use')) {
            errorMsg = 'Email is already in use.';
        } else if (errorMsg.includes('auth/invalid-email')) {
            errorMsg = 'Invalid email format.';
        } else if (errorMsg.includes('auth/weak-password')) {
            errorMsg = 'Password is too weak.';
        }
        toast.error(errorMsg);
        } finally {
        setLoading(false);
        }
    };
  

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="bg-card p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-foreground">Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            disabled={loading}
          />
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
          <Input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            disabled={loading}
          />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Signing Up...' : 'Sign Up'}
          </Button>
        </form>
        <p className="mt-4 text-sm text-center text-muted-foreground">
          Already have an account?{' '}
          <a href="/login" className="text-primary hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;