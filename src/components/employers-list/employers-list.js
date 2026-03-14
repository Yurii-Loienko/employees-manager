import PropTypes from 'prop-types';
import {TransitionGroup, CSSTransition} from 'react-transition-group';
import EmployersListItem from "../employers-list-item/employers-list-item";
import './employers-list.css';

const EmployersList = ({data, onDelete, onToggleProp, onSalaryChange, onNameChange}) => {

    if (data.length === 0) {
        return (
            <div className="app-list-empty">
                <i className="fas fa-users-slash"></i>
                <p>No employees yet</p>
                <span>Add your first employee using the form below</span>
            </div>
        );
    }

    return (
        <ul className="app-list list-group">
            <TransitionGroup component={null}>
                {data.map(item => {
                    const {id, ...itemProps} = item;
                    return (
                        <CSSTransition key={id} timeout={300} classNames="item">
                            <EmployersListItem
                                {...itemProps}
                                onDelete={() => onDelete(id)}
                                onToggleProp={(e) => onToggleProp(id, e.currentTarget.getAttribute('data-toggle'))}
                                onSalaryChange={(value) => onSalaryChange(id, value)}
                                onNameChange={(value) => onNameChange(id, value)}
                            />
                        </CSSTransition>
                    )
                })}
            </TransitionGroup>
        </ul>
    );
}

EmployersList.propTypes = {
    data: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        salary: PropTypes.number.isRequired,
        increase: PropTypes.bool.isRequired,
        rise: PropTypes.bool.isRequired,
    })).isRequired,
    onDelete: PropTypes.func.isRequired,
    onToggleProp: PropTypes.func.isRequired,
    onSalaryChange: PropTypes.func.isRequired,
    onNameChange: PropTypes.func.isRequired,
};

export default EmployersList;
