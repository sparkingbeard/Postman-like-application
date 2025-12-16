const sequelize = require('../config/db');

const User = require('./User');
const Workspace = require('./Workspace');
const Collection = require('./Collection');
const Request = require('./Request');
const RequestHeader = require('./RequestHeader');
const RequestBody = require('./RequestBody');
const Environment = require('./Environment');
const EnvironmentVariable = require('./EnvironmentVariable');
const History = require('./History');


// User to Workspace
User.hasMany(Workspace, { foreignKey: 'user_id' });
Workspace.belongsTo(User, { foreignKey: 'user_id' });

// Workspace to Collection
Workspace.hasMany(Collection, { foreignKey: 'workspace_id' });
Collection.belongsTo(Workspace, { foreignKey: 'workspace_id' });

// Collection to Request
Collection.hasMany(Request, { foreignKey: 'collection_id', as: 'requests' });
Request.belongsTo(Collection, { foreignKey: 'collection_id', as: 'collection' });

// Request to RequestHeader
Request.hasMany(RequestHeader, { foreignKey: 'request_id' });
RequestHeader.belongsTo(Request, { foreignKey: 'request_id' });

// Request to RequestBody
Request.hasMany(RequestBody, { foreignKey: 'request_id' });
RequestBody.belongsTo(Request, { foreignKey: 'request_id' });

// Workspace to Environment
Workspace.hasMany(Environment, {
  foreignKey: 'workspace_id',
  as: "environments"
});
Environment.belongsTo(Workspace, {
  foreignKey: 'workspace_id',
  as: "workspace",
  onDelete: "CASCADE"
});

// Environment to EnvironmentVariable
Environment.hasMany(EnvironmentVariable, {
  foreignKey: 'environment_id',
  as: "variables"
});
EnvironmentVariable.belongsTo(Environment, {
  foreignKey: 'environment_id',
  as: "environment",
  onDelete: "CASCADE"
});

// User to History
User.hasMany(History, { foreignKey: 'user_id' });
History.belongsTo(User, { foreignKey: 'user_id' });

// Request to History
Request.hasMany(History, { foreignKey: 'request_id' });
History.belongsTo(Request, { foreignKey: 'request_id' });


module.exports = {
  sequelize,
  User,
  Workspace,
  Collection,
  Request,
  RequestHeader,
  RequestBody,
  Environment,
  EnvironmentVariable,
  History
};