import LoginForm from './LoginForm';

// Admin-facing login — shouldn't be indexed.
export const metadata = {
  title: 'Admin Login | Saboo AutoZone',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return <LoginForm />;
}
