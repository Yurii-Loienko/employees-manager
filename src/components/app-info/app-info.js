import PropTypes from 'prop-types';
import './app-info.css';

const AppInfo = ({employees, increased, totalSalary}) => {
    return (
        <div className="app-info">
            <h1>Employees Manager</h1>
            <div className="app-info-stats">
                <div className="stat">
                    <span className="stat-value">{employees}</span>
                    <span className="stat-label">Employees</span>
                </div>
                <div className="stat">
                    <span className="stat-value">{increased}</span>
                    <span className="stat-label">Get award</span>
                </div>
                <div className="stat">
                    <span className="stat-value">${totalSalary.toLocaleString()}</span>
                    <span className="stat-label">Total salary</span>
                </div>
            </div>
        </div>
    );
}

AppInfo.propTypes = {
    employees: PropTypes.number.isRequired,
    increased: PropTypes.number.isRequired,
    totalSalary: PropTypes.number.isRequired,
};

export default AppInfo;
