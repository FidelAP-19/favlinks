import React, { Component } from "react";

class Form extends Component {
  state = {
    name: "",
    URL: "",
  };

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({
      [name]: value,
    });
  };

  submitForm = (event) => {
    event.preventDefault();
    const { name, URL } = this.state;

    if (!name.trim() || !URL.trim()) return;

    this.props.handleSubmit({ name, URL });

    this.setState({
      name: "",
      URL: "",
    });
  };

  render() {
    const { name, URL } = this.state;

    return (
      <form className="form-root" onSubmit={this.submitForm}>
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={this.handleChange}
          />
        </div>
        <div className="form-field">
          <label htmlFor="URL">URL</label>
          <input
            type="text"
            id="URL"
            name="URL"
            value={URL}
            onChange={this.handleChange}
          />
        </div>
        <div className="form-submit">
          <input type="submit" value="Submit" />
        </div>
      </form>
    );
  }
}

export default Form;