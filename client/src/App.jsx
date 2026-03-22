import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout }           from './components/Layout/Layout.jsx'
import { DashboardPage }    from './pages/DashboardPage.jsx'
import { TransactionsPage } from './pages/TransactionsPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index              element={<DashboardPage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="*"            element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
