import React, {Component} from 'react';
import PropTypes from 'prop-types';
import './employers-list-item.css';

class EmployeesListItem extends Component {

    constructor(props) {
        super(props);
        this.state = {
            editSalary: props.salary,
            editingSalary: false,
            editName: props.name,
            editingName: false,
        };
    }

    onSalaryFocus = () => {
        this.setState({editingSalary: true, editSalary: this.props.salary});
    }

    onSalaryChange = (e) => {
        this.setState({editSalary: e.target.value});
    }

    onSalaryBlur = () => {
        const value = Number(this.state.editSalary);
        if (!isNaN(value) && value >= 0) {
            this.props.onSalaryChange(value);
        }
        this.setState({editingSalary: false});
    }

    onNameClick = () => {
        this.setState({editingName: true, editName: this.props.name});
    }

    onNameChange = (e) => {
        this.setState({editName: e.target.value});
    }

    onNameBlur = () => {
        const trimmed = this.state.editName.trim();
        if (trimmed.length >= 2) {
            this.props.onNameChange(trimmed);
        }
        this.setState({editingName: false});
    }

    onKeyDown = (e) => {
        if (e.key === 'Enter') e.target.blur();
        if (e.key === 'Escape') {
            this.setState({editingName: false, editingSalary: false});
        }
    }

    render() {
        const {name, salary, onDelete, onToggleProp, increase, rise} = this.props;
        const {editSalary, editingSalary, editName, editingName} = this.state;

        let classNames = "list-group-item d-flex justify-content-between";
        if (increase) classNames += ' increase';
        if (rise) classNames += ' like';

        return (
            <li className={classNames}>
                {editingName ? (
                    <input
                        type="text"
                        className="list-group-item-label-input"
                        value={editName}
                        onChange={this.onNameChange}
                        onBlur={this.onNameBlur}
                        onKeyDown={this.onKeyDown}
                        autoFocus
                    />
                ) : (
                    <span
                        className="list-group-item-label"
                        onClick={onToggleProp}
                        onDoubleClick={this.onNameClick}
                        data-toggle="rise"
                        title="Click: toggle rise. Double-click: edit name"
                    >
                        {name}
                    </span>
                )}
                <input
                    type={editingSalary ? "number" : "text"}
                    className="list-group-item-input"
                    value={editingSalary ? editSalary : salary + '$'}
                    onFocus={this.onSalaryFocus}
                    onChange={this.onSalaryChange}
                    onBlur={this.onSalaryBlur}
                    onKeyDown={this.onKeyDown}
                />
                <div className='d-flex justify-content-center align-items-center'>
                    <button type="button"
                            className="btn-cookie btn-sm"
                            onClick={onToggleProp}
                            data-toggle="increase"
                            title="Toggle award">
                        <i className="fas fa-cookie"></i>
                    </button>

                    <button type="button"
                            className="btn-trash btn-sm"
                            onClick={onDelete}
                            title="Delete">
                        <i className="fas fa-trash"></i>
                    </button>
                    <i className="fas fa-star"></i>
                </div>
            </li>
        )
    }
}

EmployeesListItem.propTypes = {
    name: PropTypes.string.isRequired,
    salary: PropTypes.number.isRequired,
    increase: PropTypes.bool.isRequired,
    rise: PropTypes.bool.isRequired,
    onDelete: PropTypes.func.isRequired,
    onToggleProp: PropTypes.func.isRequired,
    onSalaryChange: PropTypes.func.isRequired,
    onNameChange: PropTypes.func.isRequired,
};

export default EmployeesListItem;
