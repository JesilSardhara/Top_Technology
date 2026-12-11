import { Link } from 'react-router-dom'
import Aheader from '../Acoman/Aheader'
import Apageheader from '../Acoman/Apageheader'
import UsersTable from '../Acoman/UsersTable'

function UsersManage() {
  return (
    <div>
      <Aheader />
      <Apageheader title="Users Management" name="Users" />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="mb-3">
              <Link to="/dash" className="btn btn-secondary btn-sm">
                Back to Dashboard
              </Link>
            </div>
            <UsersTable />
          </div>
        </div>
      </div>
    </div>
  )
}

export default UsersManage
