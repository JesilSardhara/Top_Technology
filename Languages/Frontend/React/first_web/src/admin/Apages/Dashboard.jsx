import Aheader from '../Acoman/Aheader'
import Apageheader from '../Acoman/Apageheader'

function Dashboard() {
  return (
    <div>
      <Aheader />
      <Apageheader title="Dashboard" name="Dashboard" />
      <div className="container py-5">
        <h1 className="mb-0">Hlw, This is Admin Dashboard</h1>
      </div>
    </div>
  )
}

export default Dashboard
