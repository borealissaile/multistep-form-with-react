import React from "react";

const UserForm = ({ data, updateFieldHancler }) => {
  return (
    <div>
      <div className="form-control">
        <label htmlFor="name">Nome:</label>
        <input
          type="text"
          name="text"
          id="name"
          placeholder="Digite seu nome"
          required
          value={data.name || ""}
          onChange={(e) => updateFieldHancler("name", e.target.value)}
        />
      </div>

      <div className="form-control">
        <label htmlFor="email">E-mail:</label>
        <input
          type="email"
          email="email"
          id="email"
          placeholder="Digite seu e-mail"
          required
          value={data.email || ""}
          onChange={(e) => updateFieldHancler("email", e.target.value)}
        />
      </div>
    </div>
  );
};

export default UserForm;
