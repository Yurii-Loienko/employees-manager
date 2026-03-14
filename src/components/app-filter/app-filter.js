import PropTypes from 'prop-types';
import './app-filter.css';

const AppFilter = ({filter, onFilterSelect, sort, onSortSelect}) => {
    const buttonsData = [
        {name: 'all', label: 'All'},
        {name: 'rise', label: 'Upward'},
        {name: 'moreThen1000', label: 'Salary > 1000$'},
    ]

    const sortButtons = [
        {name: 'none', icon: 'fas fa-list', title: 'Default order'},
        {name: 'name', icon: 'fas fa-sort-alpha-down', title: 'Sort by name'},
        {name: 'salaryDesc', icon: 'fas fa-sort-amount-down', title: 'Sort by salary'},
    ]

    const filterBtns = buttonsData.map(({name, label}) => {
        const active = filter === name;
        const clazz = active ? 'btn btn-light' : 'btn btn-outline-light';
        return (
            <button
                className={clazz}
                type="button"
                key={name}
                onClick={() => onFilterSelect(name)}
            >
                {label}
            </button>
        )
    })

    const sortBtns = sortButtons.map(({name, icon, title}) => {
        const active = sort === name;
        const clazz = active ? 'sort-btn active' : 'sort-btn';
        return (
            <button
                className={clazz}
                type="button"
                key={name}
                title={title}
                onClick={() => onSortSelect(name)}
            >
                <i className={icon}></i>
            </button>
        )
    })

    return (
        <div className="app-filter">
            <div className="btn-group">
                {filterBtns}
            </div>
            <div className="sort-group">
                {sortBtns}
            </div>
        </div>
    );
}

AppFilter.propTypes = {
    filter: PropTypes.string.isRequired,
    onFilterSelect: PropTypes.func.isRequired,
    sort: PropTypes.string.isRequired,
    onSortSelect: PropTypes.func.isRequired,
};

export default AppFilter;
