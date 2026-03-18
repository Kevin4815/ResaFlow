import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import Avatar from 'react-avatar';
import Divider from '@mui/material/Divider';
import { Link } from 'react-router-dom';


export default function SidebarMenu() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
        <Sidebar className='bg-slate-300'>
            <Menu>
                <MenuItem className="mb-4 mt-8 text-center text-slate-600">
                    RESAFLOW
                </MenuItem>
                <div className='text-center mb-8'>
                    <Avatar className='rounded-full mb-4' name="Foo Bar" />
                    <p>Pierre Langlois</p>
                </div>
                <div>
                    <div className='flex-1'>
                        <MenuItem component={<Link to="dashboard" />}> Dashboard </MenuItem>
                        <MenuItem component={<Link to="schedules" />}> Planning </MenuItem>
                        <MenuItem component={<Link to="reservations" />}>
                            Mes rendez-vous
                        </MenuItem>
                    </div>
                    <Divider />
                    <div className=''>
                        <MenuItem> Déconnexion </MenuItem>
                    </div>
                </div>
            </Menu>
        </Sidebar>
    </div>
  )
}
