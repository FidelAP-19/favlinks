import React, { Component } from "react";
import Table from "./Table";
import Form from "./Form";

class LinkContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      favLinks: [
        { name: "Github", URL: "https://www.github.com/camunity" },
        { name: "Twitter", URL: "https://www.twitter.com/camothefamo" },
        { name: "Instagram", URL: "https://www.instagram.com/camothefamo" },
      ],
    };
  }

  removeLink = (index) => {
    const { favLinks } = this.state;
    this.setState({
      favLinks: favLinks.filter((link, i) => i !== index),
    });
  };

  handleSubmit = (link) => {
    this.setState({
      favLinks: [...this.state.favLinks, link],
    });
  };

  render() {
    return (
      <div className="link-container">
        <h1>My Favorite Links</h1>
        <p>Add a new url with a name and link to the table.</p>

        <Table linkData={this.state.favLinks} removeLink={this.removeLink} />

        <h2 className="section-title">Add New</h2>
        <Form handleSubmit={this.handleSubmit} />
      </div>
    );
  }
}

export default LinkContainer;
