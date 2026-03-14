import PropTypes from 'prop-types';
import {Component} from "react";
import './employers-add-form.scss';

class EmployersAddForm extends Component {
    state = {
        name: '',
        salary: '',
        errors: {},
        submitted: false,
    }

    validate = () => {
        const {name, salary} = this.state;
        const errors = {};

        if (!name.trim()) {
            errors.name = 'Name is required';
        } else if (name.trim().length < 3) {
            errors.name = 'Name must be at least 3 characters';
        }

        if (!salary && salary !== 0) {
            errors.salary = 'Salary is required';
        } else if (Number(salary) <= 0) {
            errors.salary = 'Salary must be greater than 0';
        }

        return errors;
    }

    onValueChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        }, () => {
            if (this.state.submitted) {
                this.setState({errors: this.validate()});
            }
        })
    }

    onSubmit = (e) => {
        e.preventDefault();
        const errors = this.validate();
        this.setState({errors, submitted: true});

        if (Object.keys(errors).length > 0) return;

        this.props.onAdd(this.state.name.trim(), Number(this.state.salary));
        this.setState({
            name: '',
            salary: '',
            errors: {},
            submitted: false,
        })
    }

    render() {
        const {name, salary, errors} = this.state;

        return (
            <div className="app-add-form">
                <h3>Add new employee</h3>
                <form
                    className="add-form"
                    onSubmit={this.onSubmit}
                    noValidate
                >
                    <div className="add-form-row">
                        <div className="form-field">
                            <input type="text"
                                   className={`form-control new-post-label ${errors.name ? 'is-invalid' : ''}`}
                                   placeholder="What is the name?"
                                   name="name"
                                   value={name}
                                   onChange={this.onValueChange}
                            />
                            {errors.name && <div className="field-error">{errors.name}</div>}
                        </div>
                        <div className="form-field">
                            <input type="number"
                                   className={`form-control new-post-label ${errors.salary ? 'is-invalid' : ''}`}
                                   placeholder="Salary in $?"
                                   name="salary"
                                   value={salary}
                                   onChange={this.onValueChange}
                            />
                            {errors.salary && <div className="field-error">{errors.salary}</div>}
                        </div>
                        <button type="submit" className="btn add-submit-btn">Add</button>
                    </div>
                </form>
            </div>
        );
    }
}

EmployersAddForm.propTypes = {
    onAdd: PropTypes.func.isRequired,
};

export default EmployersAddForm;
