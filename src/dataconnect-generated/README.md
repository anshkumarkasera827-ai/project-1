# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetCategory*](#getcategory)
  - [*ListCategories*](#listcategories)
  - [*GetService*](#getservice)
  - [*ListServices*](#listservices)
  - [*GetDocumentRequirement*](#getdocumentrequirement)
  - [*ListDocumentRequirements*](#listdocumentrequirements)
  - [*GetFeeStructure*](#getfeestructure)
  - [*ListFeeStructures*](#listfeestructures)
  - [*GetMySavedService*](#getmysavedservice)
  - [*ListMySavedServices*](#listmysavedservices)
- [**Mutations**](#mutations)
  - [*CreateCategory*](#createcategory)
  - [*UpdateCategory*](#updatecategory)
  - [*DeleteCategory*](#deletecategory)
  - [*CreateService*](#createservice)
  - [*UpdateService*](#updateservice)
  - [*DeleteService*](#deleteservice)
  - [*CreateDocumentRequirement*](#createdocumentrequirement)
  - [*UpdateDocumentRequirement*](#updatedocumentrequirement)
  - [*DeleteDocumentRequirement*](#deletedocumentrequirement)
  - [*CreateFeeStructure*](#createfeestructure)
  - [*UpdateFeeStructure*](#updatefeestructure)
  - [*DeleteFeeStructure*](#deletefeestructure)
  - [*SaveService*](#saveservice)
  - [*UpdateSavedService*](#updatesavedservice)
  - [*DeleteSavedService*](#deletesavedservice)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetCategory
You can execute the `GetCategory` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCategory(vars: GetCategoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetCategoryData, GetCategoryVariables>;

interface GetCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCategoryVariables): QueryRef<GetCategoryData, GetCategoryVariables>;
}
export const getCategoryRef: GetCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCategory(dc: DataConnect, vars: GetCategoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetCategoryData, GetCategoryVariables>;

interface GetCategoryRef {
  ...
  (dc: DataConnect, vars: GetCategoryVariables): QueryRef<GetCategoryData, GetCategoryVariables>;
}
export const getCategoryRef: GetCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCategoryRef:
```typescript
const name = getCategoryRef.operationName;
console.log(name);
```

### Variables
The `GetCategory` query requires an argument of type `GetCategoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetCategoryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetCategory` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCategoryData {
  category?: {
    name: string;
    iconUrl?: string | null;
  };
}
```
### Using `GetCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCategory, GetCategoryVariables } from '@dataconnect/generated';

// The `GetCategory` query requires an argument of type `GetCategoryVariables`:
const getCategoryVars: GetCategoryVariables = {
  id: ..., 
};

// Call the `getCategory()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCategory(getCategoryVars);
// Variables can be defined inline as well.
const { data } = await getCategory({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCategory(dataConnect, getCategoryVars);

console.log(data.category);

// Or, you can use the `Promise` API.
getCategory(getCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.category);
});
```

### Using `GetCategory`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCategoryRef, GetCategoryVariables } from '@dataconnect/generated';

// The `GetCategory` query requires an argument of type `GetCategoryVariables`:
const getCategoryVars: GetCategoryVariables = {
  id: ..., 
};

// Call the `getCategoryRef()` function to get a reference to the query.
const ref = getCategoryRef(getCategoryVars);
// Variables can be defined inline as well.
const ref = getCategoryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCategoryRef(dataConnect, getCategoryVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.category);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.category);
});
```

## ListCategories
You can execute the `ListCategories` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listCategories(options?: ExecuteQueryOptions): QueryPromise<ListCategoriesData, undefined>;

interface ListCategoriesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCategoriesData, undefined>;
}
export const listCategoriesRef: ListCategoriesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listCategories(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCategoriesData, undefined>;

interface ListCategoriesRef {
  ...
  (dc: DataConnect): QueryRef<ListCategoriesData, undefined>;
}
export const listCategoriesRef: ListCategoriesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listCategoriesRef:
```typescript
const name = listCategoriesRef.operationName;
console.log(name);
```

### Variables
The `ListCategories` query has no variables.
### Return Type
Recall that executing the `ListCategories` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListCategoriesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListCategoriesData {
  categories: ({
    name: string;
  })[];
}
```
### Using `ListCategories`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listCategories } from '@dataconnect/generated';


// Call the `listCategories()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listCategories();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listCategories(dataConnect);

console.log(data.categories);

// Or, you can use the `Promise` API.
listCategories().then((response) => {
  const data = response.data;
  console.log(data.categories);
});
```

### Using `ListCategories`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listCategoriesRef } from '@dataconnect/generated';


// Call the `listCategoriesRef()` function to get a reference to the query.
const ref = listCategoriesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listCategoriesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.categories);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.categories);
});
```

## GetService
You can execute the `GetService` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getService(vars: GetServiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetServiceData, GetServiceVariables>;

interface GetServiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetServiceVariables): QueryRef<GetServiceData, GetServiceVariables>;
}
export const getServiceRef: GetServiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getService(dc: DataConnect, vars: GetServiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetServiceData, GetServiceVariables>;

interface GetServiceRef {
  ...
  (dc: DataConnect, vars: GetServiceVariables): QueryRef<GetServiceData, GetServiceVariables>;
}
export const getServiceRef: GetServiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getServiceRef:
```typescript
const name = getServiceRef.operationName;
console.log(name);
```

### Variables
The `GetService` query requires an argument of type `GetServiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetServiceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetService` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetServiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetServiceData {
  service?: {
    name: string;
    description: string;
  };
}
```
### Using `GetService`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getService, GetServiceVariables } from '@dataconnect/generated';

// The `GetService` query requires an argument of type `GetServiceVariables`:
const getServiceVars: GetServiceVariables = {
  id: ..., 
};

// Call the `getService()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getService(getServiceVars);
// Variables can be defined inline as well.
const { data } = await getService({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getService(dataConnect, getServiceVars);

console.log(data.service);

// Or, you can use the `Promise` API.
getService(getServiceVars).then((response) => {
  const data = response.data;
  console.log(data.service);
});
```

### Using `GetService`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getServiceRef, GetServiceVariables } from '@dataconnect/generated';

// The `GetService` query requires an argument of type `GetServiceVariables`:
const getServiceVars: GetServiceVariables = {
  id: ..., 
};

// Call the `getServiceRef()` function to get a reference to the query.
const ref = getServiceRef(getServiceVars);
// Variables can be defined inline as well.
const ref = getServiceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getServiceRef(dataConnect, getServiceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.service);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.service);
});
```

## ListServices
You can execute the `ListServices` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listServices(options?: ExecuteQueryOptions): QueryPromise<ListServicesData, undefined>;

interface ListServicesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListServicesData, undefined>;
}
export const listServicesRef: ListServicesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listServices(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListServicesData, undefined>;

interface ListServicesRef {
  ...
  (dc: DataConnect): QueryRef<ListServicesData, undefined>;
}
export const listServicesRef: ListServicesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listServicesRef:
```typescript
const name = listServicesRef.operationName;
console.log(name);
```

### Variables
The `ListServices` query has no variables.
### Return Type
Recall that executing the `ListServices` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListServicesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListServicesData {
  services: ({
    name: string;
  })[];
}
```
### Using `ListServices`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listServices } from '@dataconnect/generated';


// Call the `listServices()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listServices();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listServices(dataConnect);

console.log(data.services);

// Or, you can use the `Promise` API.
listServices().then((response) => {
  const data = response.data;
  console.log(data.services);
});
```

### Using `ListServices`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listServicesRef } from '@dataconnect/generated';


// Call the `listServicesRef()` function to get a reference to the query.
const ref = listServicesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listServicesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.services);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.services);
});
```

## GetDocumentRequirement
You can execute the `GetDocumentRequirement` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getDocumentRequirement(vars: GetDocumentRequirementVariables, options?: ExecuteQueryOptions): QueryPromise<GetDocumentRequirementData, GetDocumentRequirementVariables>;

interface GetDocumentRequirementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetDocumentRequirementVariables): QueryRef<GetDocumentRequirementData, GetDocumentRequirementVariables>;
}
export const getDocumentRequirementRef: GetDocumentRequirementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getDocumentRequirement(dc: DataConnect, vars: GetDocumentRequirementVariables, options?: ExecuteQueryOptions): QueryPromise<GetDocumentRequirementData, GetDocumentRequirementVariables>;

interface GetDocumentRequirementRef {
  ...
  (dc: DataConnect, vars: GetDocumentRequirementVariables): QueryRef<GetDocumentRequirementData, GetDocumentRequirementVariables>;
}
export const getDocumentRequirementRef: GetDocumentRequirementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getDocumentRequirementRef:
```typescript
const name = getDocumentRequirementRef.operationName;
console.log(name);
```

### Variables
The `GetDocumentRequirement` query requires an argument of type `GetDocumentRequirementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetDocumentRequirementVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetDocumentRequirement` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetDocumentRequirementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetDocumentRequirementData {
  documentRequirement?: {
    name: string;
    isMandatory: boolean;
  };
}
```
### Using `GetDocumentRequirement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getDocumentRequirement, GetDocumentRequirementVariables } from '@dataconnect/generated';

// The `GetDocumentRequirement` query requires an argument of type `GetDocumentRequirementVariables`:
const getDocumentRequirementVars: GetDocumentRequirementVariables = {
  id: ..., 
};

// Call the `getDocumentRequirement()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getDocumentRequirement(getDocumentRequirementVars);
// Variables can be defined inline as well.
const { data } = await getDocumentRequirement({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getDocumentRequirement(dataConnect, getDocumentRequirementVars);

console.log(data.documentRequirement);

// Or, you can use the `Promise` API.
getDocumentRequirement(getDocumentRequirementVars).then((response) => {
  const data = response.data;
  console.log(data.documentRequirement);
});
```

### Using `GetDocumentRequirement`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getDocumentRequirementRef, GetDocumentRequirementVariables } from '@dataconnect/generated';

// The `GetDocumentRequirement` query requires an argument of type `GetDocumentRequirementVariables`:
const getDocumentRequirementVars: GetDocumentRequirementVariables = {
  id: ..., 
};

// Call the `getDocumentRequirementRef()` function to get a reference to the query.
const ref = getDocumentRequirementRef(getDocumentRequirementVars);
// Variables can be defined inline as well.
const ref = getDocumentRequirementRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getDocumentRequirementRef(dataConnect, getDocumentRequirementVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.documentRequirement);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.documentRequirement);
});
```

## ListDocumentRequirements
You can execute the `ListDocumentRequirements` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listDocumentRequirements(options?: ExecuteQueryOptions): QueryPromise<ListDocumentRequirementsData, undefined>;

interface ListDocumentRequirementsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListDocumentRequirementsData, undefined>;
}
export const listDocumentRequirementsRef: ListDocumentRequirementsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listDocumentRequirements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListDocumentRequirementsData, undefined>;

interface ListDocumentRequirementsRef {
  ...
  (dc: DataConnect): QueryRef<ListDocumentRequirementsData, undefined>;
}
export const listDocumentRequirementsRef: ListDocumentRequirementsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listDocumentRequirementsRef:
```typescript
const name = listDocumentRequirementsRef.operationName;
console.log(name);
```

### Variables
The `ListDocumentRequirements` query has no variables.
### Return Type
Recall that executing the `ListDocumentRequirements` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListDocumentRequirementsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListDocumentRequirementsData {
  documentRequirements: ({
    name: string;
  })[];
}
```
### Using `ListDocumentRequirements`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listDocumentRequirements } from '@dataconnect/generated';


// Call the `listDocumentRequirements()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listDocumentRequirements();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listDocumentRequirements(dataConnect);

console.log(data.documentRequirements);

// Or, you can use the `Promise` API.
listDocumentRequirements().then((response) => {
  const data = response.data;
  console.log(data.documentRequirements);
});
```

### Using `ListDocumentRequirements`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listDocumentRequirementsRef } from '@dataconnect/generated';


// Call the `listDocumentRequirementsRef()` function to get a reference to the query.
const ref = listDocumentRequirementsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listDocumentRequirementsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.documentRequirements);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.documentRequirements);
});
```

## GetFeeStructure
You can execute the `GetFeeStructure` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getFeeStructure(vars: GetFeeStructureVariables, options?: ExecuteQueryOptions): QueryPromise<GetFeeStructureData, GetFeeStructureVariables>;

interface GetFeeStructureRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFeeStructureVariables): QueryRef<GetFeeStructureData, GetFeeStructureVariables>;
}
export const getFeeStructureRef: GetFeeStructureRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getFeeStructure(dc: DataConnect, vars: GetFeeStructureVariables, options?: ExecuteQueryOptions): QueryPromise<GetFeeStructureData, GetFeeStructureVariables>;

interface GetFeeStructureRef {
  ...
  (dc: DataConnect, vars: GetFeeStructureVariables): QueryRef<GetFeeStructureData, GetFeeStructureVariables>;
}
export const getFeeStructureRef: GetFeeStructureRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getFeeStructureRef:
```typescript
const name = getFeeStructureRef.operationName;
console.log(name);
```

### Variables
The `GetFeeStructure` query requires an argument of type `GetFeeStructureVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetFeeStructureVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetFeeStructure` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetFeeStructureData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetFeeStructureData {
  feeStructure?: {
    amount: number;
    currency: string;
  };
}
```
### Using `GetFeeStructure`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getFeeStructure, GetFeeStructureVariables } from '@dataconnect/generated';

// The `GetFeeStructure` query requires an argument of type `GetFeeStructureVariables`:
const getFeeStructureVars: GetFeeStructureVariables = {
  id: ..., 
};

// Call the `getFeeStructure()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getFeeStructure(getFeeStructureVars);
// Variables can be defined inline as well.
const { data } = await getFeeStructure({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getFeeStructure(dataConnect, getFeeStructureVars);

console.log(data.feeStructure);

// Or, you can use the `Promise` API.
getFeeStructure(getFeeStructureVars).then((response) => {
  const data = response.data;
  console.log(data.feeStructure);
});
```

### Using `GetFeeStructure`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getFeeStructureRef, GetFeeStructureVariables } from '@dataconnect/generated';

// The `GetFeeStructure` query requires an argument of type `GetFeeStructureVariables`:
const getFeeStructureVars: GetFeeStructureVariables = {
  id: ..., 
};

// Call the `getFeeStructureRef()` function to get a reference to the query.
const ref = getFeeStructureRef(getFeeStructureVars);
// Variables can be defined inline as well.
const ref = getFeeStructureRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getFeeStructureRef(dataConnect, getFeeStructureVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.feeStructure);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.feeStructure);
});
```

## ListFeeStructures
You can execute the `ListFeeStructures` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listFeeStructures(options?: ExecuteQueryOptions): QueryPromise<ListFeeStructuresData, undefined>;

interface ListFeeStructuresRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListFeeStructuresData, undefined>;
}
export const listFeeStructuresRef: ListFeeStructuresRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listFeeStructures(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListFeeStructuresData, undefined>;

interface ListFeeStructuresRef {
  ...
  (dc: DataConnect): QueryRef<ListFeeStructuresData, undefined>;
}
export const listFeeStructuresRef: ListFeeStructuresRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listFeeStructuresRef:
```typescript
const name = listFeeStructuresRef.operationName;
console.log(name);
```

### Variables
The `ListFeeStructures` query has no variables.
### Return Type
Recall that executing the `ListFeeStructures` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListFeeStructuresData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListFeeStructuresData {
  feeStructures: ({
    amount: number;
    currency: string;
  })[];
}
```
### Using `ListFeeStructures`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listFeeStructures } from '@dataconnect/generated';


// Call the `listFeeStructures()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listFeeStructures();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listFeeStructures(dataConnect);

console.log(data.feeStructures);

// Or, you can use the `Promise` API.
listFeeStructures().then((response) => {
  const data = response.data;
  console.log(data.feeStructures);
});
```

### Using `ListFeeStructures`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listFeeStructuresRef } from '@dataconnect/generated';


// Call the `listFeeStructuresRef()` function to get a reference to the query.
const ref = listFeeStructuresRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listFeeStructuresRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.feeStructures);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.feeStructures);
});
```

## GetMySavedService
You can execute the `GetMySavedService` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMySavedService(vars: GetMySavedServiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetMySavedServiceData, GetMySavedServiceVariables>;

interface GetMySavedServiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMySavedServiceVariables): QueryRef<GetMySavedServiceData, GetMySavedServiceVariables>;
}
export const getMySavedServiceRef: GetMySavedServiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMySavedService(dc: DataConnect, vars: GetMySavedServiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetMySavedServiceData, GetMySavedServiceVariables>;

interface GetMySavedServiceRef {
  ...
  (dc: DataConnect, vars: GetMySavedServiceVariables): QueryRef<GetMySavedServiceData, GetMySavedServiceVariables>;
}
export const getMySavedServiceRef: GetMySavedServiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMySavedServiceRef:
```typescript
const name = getMySavedServiceRef.operationName;
console.log(name);
```

### Variables
The `GetMySavedService` query requires an argument of type `GetMySavedServiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetMySavedServiceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetMySavedService` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMySavedServiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMySavedServiceData {
  userSavedService?: {
    note?: string | null;
    service: {
      name: string;
    };
  };
}
```
### Using `GetMySavedService`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMySavedService, GetMySavedServiceVariables } from '@dataconnect/generated';

// The `GetMySavedService` query requires an argument of type `GetMySavedServiceVariables`:
const getMySavedServiceVars: GetMySavedServiceVariables = {
  id: ..., 
};

// Call the `getMySavedService()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMySavedService(getMySavedServiceVars);
// Variables can be defined inline as well.
const { data } = await getMySavedService({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMySavedService(dataConnect, getMySavedServiceVars);

console.log(data.userSavedService);

// Or, you can use the `Promise` API.
getMySavedService(getMySavedServiceVars).then((response) => {
  const data = response.data;
  console.log(data.userSavedService);
});
```

### Using `GetMySavedService`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMySavedServiceRef, GetMySavedServiceVariables } from '@dataconnect/generated';

// The `GetMySavedService` query requires an argument of type `GetMySavedServiceVariables`:
const getMySavedServiceVars: GetMySavedServiceVariables = {
  id: ..., 
};

// Call the `getMySavedServiceRef()` function to get a reference to the query.
const ref = getMySavedServiceRef(getMySavedServiceVars);
// Variables can be defined inline as well.
const ref = getMySavedServiceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMySavedServiceRef(dataConnect, getMySavedServiceVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.userSavedService);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.userSavedService);
});
```

## ListMySavedServices
You can execute the `ListMySavedServices` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMySavedServices(options?: ExecuteQueryOptions): QueryPromise<ListMySavedServicesData, undefined>;

interface ListMySavedServicesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMySavedServicesData, undefined>;
}
export const listMySavedServicesRef: ListMySavedServicesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMySavedServices(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMySavedServicesData, undefined>;

interface ListMySavedServicesRef {
  ...
  (dc: DataConnect): QueryRef<ListMySavedServicesData, undefined>;
}
export const listMySavedServicesRef: ListMySavedServicesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMySavedServicesRef:
```typescript
const name = listMySavedServicesRef.operationName;
console.log(name);
```

### Variables
The `ListMySavedServices` query has no variables.
### Return Type
Recall that executing the `ListMySavedServices` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMySavedServicesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMySavedServicesData {
  userSavedServices: ({
    note?: string | null;
    service: {
      name: string;
    };
  })[];
}
```
### Using `ListMySavedServices`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMySavedServices } from '@dataconnect/generated';


// Call the `listMySavedServices()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMySavedServices();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMySavedServices(dataConnect);

console.log(data.userSavedServices);

// Or, you can use the `Promise` API.
listMySavedServices().then((response) => {
  const data = response.data;
  console.log(data.userSavedServices);
});
```

### Using `ListMySavedServices`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMySavedServicesRef } from '@dataconnect/generated';


// Call the `listMySavedServicesRef()` function to get a reference to the query.
const ref = listMySavedServicesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMySavedServicesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.userSavedServices);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.userSavedServices);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateCategory
You can execute the `CreateCategory` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createCategory(): MutationPromise<CreateCategoryData, undefined>;

interface CreateCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateCategoryData, undefined>;
}
export const createCategoryRef: CreateCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createCategory(dc: DataConnect): MutationPromise<CreateCategoryData, undefined>;

interface CreateCategoryRef {
  ...
  (dc: DataConnect): MutationRef<CreateCategoryData, undefined>;
}
export const createCategoryRef: CreateCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createCategoryRef:
```typescript
const name = createCategoryRef.operationName;
console.log(name);
```

### Variables
The `CreateCategory` mutation has no variables.
### Return Type
Recall that executing the `CreateCategory` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateCategoryData {
  category_insert: Category_Key;
}
```
### Using `CreateCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createCategory } from '@dataconnect/generated';


// Call the `createCategory()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createCategory();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createCategory(dataConnect);

console.log(data.category_insert);

// Or, you can use the `Promise` API.
createCategory().then((response) => {
  const data = response.data;
  console.log(data.category_insert);
});
```

### Using `CreateCategory`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createCategoryRef } from '@dataconnect/generated';


// Call the `createCategoryRef()` function to get a reference to the mutation.
const ref = createCategoryRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createCategoryRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.category_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.category_insert);
});
```

## UpdateCategory
You can execute the `UpdateCategory` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateCategory(vars: UpdateCategoryVariables): MutationPromise<UpdateCategoryData, UpdateCategoryVariables>;

interface UpdateCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCategoryVariables): MutationRef<UpdateCategoryData, UpdateCategoryVariables>;
}
export const updateCategoryRef: UpdateCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateCategory(dc: DataConnect, vars: UpdateCategoryVariables): MutationPromise<UpdateCategoryData, UpdateCategoryVariables>;

interface UpdateCategoryRef {
  ...
  (dc: DataConnect, vars: UpdateCategoryVariables): MutationRef<UpdateCategoryData, UpdateCategoryVariables>;
}
export const updateCategoryRef: UpdateCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateCategoryRef:
```typescript
const name = updateCategoryRef.operationName;
console.log(name);
```

### Variables
The `UpdateCategory` mutation requires an argument of type `UpdateCategoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateCategoryVariables {
  id: UUIDString;
  name: string;
}
```
### Return Type
Recall that executing the `UpdateCategory` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateCategoryData {
  category_update?: Category_Key | null;
}
```
### Using `UpdateCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateCategory, UpdateCategoryVariables } from '@dataconnect/generated';

// The `UpdateCategory` mutation requires an argument of type `UpdateCategoryVariables`:
const updateCategoryVars: UpdateCategoryVariables = {
  id: ..., 
  name: ..., 
};

// Call the `updateCategory()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateCategory(updateCategoryVars);
// Variables can be defined inline as well.
const { data } = await updateCategory({ id: ..., name: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateCategory(dataConnect, updateCategoryVars);

console.log(data.category_update);

// Or, you can use the `Promise` API.
updateCategory(updateCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.category_update);
});
```

### Using `UpdateCategory`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateCategoryRef, UpdateCategoryVariables } from '@dataconnect/generated';

// The `UpdateCategory` mutation requires an argument of type `UpdateCategoryVariables`:
const updateCategoryVars: UpdateCategoryVariables = {
  id: ..., 
  name: ..., 
};

// Call the `updateCategoryRef()` function to get a reference to the mutation.
const ref = updateCategoryRef(updateCategoryVars);
// Variables can be defined inline as well.
const ref = updateCategoryRef({ id: ..., name: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateCategoryRef(dataConnect, updateCategoryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.category_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.category_update);
});
```

## DeleteCategory
You can execute the `DeleteCategory` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteCategory(vars: DeleteCategoryVariables): MutationPromise<DeleteCategoryData, DeleteCategoryVariables>;

interface DeleteCategoryRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteCategoryVariables): MutationRef<DeleteCategoryData, DeleteCategoryVariables>;
}
export const deleteCategoryRef: DeleteCategoryRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteCategory(dc: DataConnect, vars: DeleteCategoryVariables): MutationPromise<DeleteCategoryData, DeleteCategoryVariables>;

interface DeleteCategoryRef {
  ...
  (dc: DataConnect, vars: DeleteCategoryVariables): MutationRef<DeleteCategoryData, DeleteCategoryVariables>;
}
export const deleteCategoryRef: DeleteCategoryRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteCategoryRef:
```typescript
const name = deleteCategoryRef.operationName;
console.log(name);
```

### Variables
The `DeleteCategory` mutation requires an argument of type `DeleteCategoryVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteCategoryVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteCategory` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteCategoryData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteCategoryData {
  category_delete?: Category_Key | null;
}
```
### Using `DeleteCategory`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteCategory, DeleteCategoryVariables } from '@dataconnect/generated';

// The `DeleteCategory` mutation requires an argument of type `DeleteCategoryVariables`:
const deleteCategoryVars: DeleteCategoryVariables = {
  id: ..., 
};

// Call the `deleteCategory()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteCategory(deleteCategoryVars);
// Variables can be defined inline as well.
const { data } = await deleteCategory({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteCategory(dataConnect, deleteCategoryVars);

console.log(data.category_delete);

// Or, you can use the `Promise` API.
deleteCategory(deleteCategoryVars).then((response) => {
  const data = response.data;
  console.log(data.category_delete);
});
```

### Using `DeleteCategory`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteCategoryRef, DeleteCategoryVariables } from '@dataconnect/generated';

// The `DeleteCategory` mutation requires an argument of type `DeleteCategoryVariables`:
const deleteCategoryVars: DeleteCategoryVariables = {
  id: ..., 
};

// Call the `deleteCategoryRef()` function to get a reference to the mutation.
const ref = deleteCategoryRef(deleteCategoryVars);
// Variables can be defined inline as well.
const ref = deleteCategoryRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteCategoryRef(dataConnect, deleteCategoryVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.category_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.category_delete);
});
```

## CreateService
You can execute the `CreateService` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createService(vars: CreateServiceVariables): MutationPromise<CreateServiceData, CreateServiceVariables>;

interface CreateServiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateServiceVariables): MutationRef<CreateServiceData, CreateServiceVariables>;
}
export const createServiceRef: CreateServiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createService(dc: DataConnect, vars: CreateServiceVariables): MutationPromise<CreateServiceData, CreateServiceVariables>;

interface CreateServiceRef {
  ...
  (dc: DataConnect, vars: CreateServiceVariables): MutationRef<CreateServiceData, CreateServiceVariables>;
}
export const createServiceRef: CreateServiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createServiceRef:
```typescript
const name = createServiceRef.operationName;
console.log(name);
```

### Variables
The `CreateService` mutation requires an argument of type `CreateServiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateServiceVariables {
  name: string;
  desc: string;
  catId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateService` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateServiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateServiceData {
  service_insert: Service_Key;
}
```
### Using `CreateService`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createService, CreateServiceVariables } from '@dataconnect/generated';

// The `CreateService` mutation requires an argument of type `CreateServiceVariables`:
const createServiceVars: CreateServiceVariables = {
  name: ..., 
  desc: ..., 
  catId: ..., 
};

// Call the `createService()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createService(createServiceVars);
// Variables can be defined inline as well.
const { data } = await createService({ name: ..., desc: ..., catId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createService(dataConnect, createServiceVars);

console.log(data.service_insert);

// Or, you can use the `Promise` API.
createService(createServiceVars).then((response) => {
  const data = response.data;
  console.log(data.service_insert);
});
```

### Using `CreateService`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createServiceRef, CreateServiceVariables } from '@dataconnect/generated';

// The `CreateService` mutation requires an argument of type `CreateServiceVariables`:
const createServiceVars: CreateServiceVariables = {
  name: ..., 
  desc: ..., 
  catId: ..., 
};

// Call the `createServiceRef()` function to get a reference to the mutation.
const ref = createServiceRef(createServiceVars);
// Variables can be defined inline as well.
const ref = createServiceRef({ name: ..., desc: ..., catId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createServiceRef(dataConnect, createServiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.service_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.service_insert);
});
```

## UpdateService
You can execute the `UpdateService` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateService(vars: UpdateServiceVariables): MutationPromise<UpdateServiceData, UpdateServiceVariables>;

interface UpdateServiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateServiceVariables): MutationRef<UpdateServiceData, UpdateServiceVariables>;
}
export const updateServiceRef: UpdateServiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateService(dc: DataConnect, vars: UpdateServiceVariables): MutationPromise<UpdateServiceData, UpdateServiceVariables>;

interface UpdateServiceRef {
  ...
  (dc: DataConnect, vars: UpdateServiceVariables): MutationRef<UpdateServiceData, UpdateServiceVariables>;
}
export const updateServiceRef: UpdateServiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateServiceRef:
```typescript
const name = updateServiceRef.operationName;
console.log(name);
```

### Variables
The `UpdateService` mutation requires an argument of type `UpdateServiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateServiceVariables {
  id: UUIDString;
  desc: string;
}
```
### Return Type
Recall that executing the `UpdateService` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateServiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateServiceData {
  service_update?: Service_Key | null;
}
```
### Using `UpdateService`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateService, UpdateServiceVariables } from '@dataconnect/generated';

// The `UpdateService` mutation requires an argument of type `UpdateServiceVariables`:
const updateServiceVars: UpdateServiceVariables = {
  id: ..., 
  desc: ..., 
};

// Call the `updateService()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateService(updateServiceVars);
// Variables can be defined inline as well.
const { data } = await updateService({ id: ..., desc: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateService(dataConnect, updateServiceVars);

console.log(data.service_update);

// Or, you can use the `Promise` API.
updateService(updateServiceVars).then((response) => {
  const data = response.data;
  console.log(data.service_update);
});
```

### Using `UpdateService`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateServiceRef, UpdateServiceVariables } from '@dataconnect/generated';

// The `UpdateService` mutation requires an argument of type `UpdateServiceVariables`:
const updateServiceVars: UpdateServiceVariables = {
  id: ..., 
  desc: ..., 
};

// Call the `updateServiceRef()` function to get a reference to the mutation.
const ref = updateServiceRef(updateServiceVars);
// Variables can be defined inline as well.
const ref = updateServiceRef({ id: ..., desc: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateServiceRef(dataConnect, updateServiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.service_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.service_update);
});
```

## DeleteService
You can execute the `DeleteService` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteService(vars: DeleteServiceVariables): MutationPromise<DeleteServiceData, DeleteServiceVariables>;

interface DeleteServiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteServiceVariables): MutationRef<DeleteServiceData, DeleteServiceVariables>;
}
export const deleteServiceRef: DeleteServiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteService(dc: DataConnect, vars: DeleteServiceVariables): MutationPromise<DeleteServiceData, DeleteServiceVariables>;

interface DeleteServiceRef {
  ...
  (dc: DataConnect, vars: DeleteServiceVariables): MutationRef<DeleteServiceData, DeleteServiceVariables>;
}
export const deleteServiceRef: DeleteServiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteServiceRef:
```typescript
const name = deleteServiceRef.operationName;
console.log(name);
```

### Variables
The `DeleteService` mutation requires an argument of type `DeleteServiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteServiceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteService` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteServiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteServiceData {
  service_delete?: Service_Key | null;
}
```
### Using `DeleteService`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteService, DeleteServiceVariables } from '@dataconnect/generated';

// The `DeleteService` mutation requires an argument of type `DeleteServiceVariables`:
const deleteServiceVars: DeleteServiceVariables = {
  id: ..., 
};

// Call the `deleteService()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteService(deleteServiceVars);
// Variables can be defined inline as well.
const { data } = await deleteService({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteService(dataConnect, deleteServiceVars);

console.log(data.service_delete);

// Or, you can use the `Promise` API.
deleteService(deleteServiceVars).then((response) => {
  const data = response.data;
  console.log(data.service_delete);
});
```

### Using `DeleteService`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteServiceRef, DeleteServiceVariables } from '@dataconnect/generated';

// The `DeleteService` mutation requires an argument of type `DeleteServiceVariables`:
const deleteServiceVars: DeleteServiceVariables = {
  id: ..., 
};

// Call the `deleteServiceRef()` function to get a reference to the mutation.
const ref = deleteServiceRef(deleteServiceVars);
// Variables can be defined inline as well.
const ref = deleteServiceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteServiceRef(dataConnect, deleteServiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.service_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.service_delete);
});
```

## CreateDocumentRequirement
You can execute the `CreateDocumentRequirement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createDocumentRequirement(vars: CreateDocumentRequirementVariables): MutationPromise<CreateDocumentRequirementData, CreateDocumentRequirementVariables>;

interface CreateDocumentRequirementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateDocumentRequirementVariables): MutationRef<CreateDocumentRequirementData, CreateDocumentRequirementVariables>;
}
export const createDocumentRequirementRef: CreateDocumentRequirementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createDocumentRequirement(dc: DataConnect, vars: CreateDocumentRequirementVariables): MutationPromise<CreateDocumentRequirementData, CreateDocumentRequirementVariables>;

interface CreateDocumentRequirementRef {
  ...
  (dc: DataConnect, vars: CreateDocumentRequirementVariables): MutationRef<CreateDocumentRequirementData, CreateDocumentRequirementVariables>;
}
export const createDocumentRequirementRef: CreateDocumentRequirementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createDocumentRequirementRef:
```typescript
const name = createDocumentRequirementRef.operationName;
console.log(name);
```

### Variables
The `CreateDocumentRequirement` mutation requires an argument of type `CreateDocumentRequirementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateDocumentRequirementVariables {
  name: string;
  servId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateDocumentRequirement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateDocumentRequirementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateDocumentRequirementData {
  documentRequirement_insert: DocumentRequirement_Key;
}
```
### Using `CreateDocumentRequirement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createDocumentRequirement, CreateDocumentRequirementVariables } from '@dataconnect/generated';

// The `CreateDocumentRequirement` mutation requires an argument of type `CreateDocumentRequirementVariables`:
const createDocumentRequirementVars: CreateDocumentRequirementVariables = {
  name: ..., 
  servId: ..., 
};

// Call the `createDocumentRequirement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createDocumentRequirement(createDocumentRequirementVars);
// Variables can be defined inline as well.
const { data } = await createDocumentRequirement({ name: ..., servId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createDocumentRequirement(dataConnect, createDocumentRequirementVars);

console.log(data.documentRequirement_insert);

// Or, you can use the `Promise` API.
createDocumentRequirement(createDocumentRequirementVars).then((response) => {
  const data = response.data;
  console.log(data.documentRequirement_insert);
});
```

### Using `CreateDocumentRequirement`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createDocumentRequirementRef, CreateDocumentRequirementVariables } from '@dataconnect/generated';

// The `CreateDocumentRequirement` mutation requires an argument of type `CreateDocumentRequirementVariables`:
const createDocumentRequirementVars: CreateDocumentRequirementVariables = {
  name: ..., 
  servId: ..., 
};

// Call the `createDocumentRequirementRef()` function to get a reference to the mutation.
const ref = createDocumentRequirementRef(createDocumentRequirementVars);
// Variables can be defined inline as well.
const ref = createDocumentRequirementRef({ name: ..., servId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createDocumentRequirementRef(dataConnect, createDocumentRequirementVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.documentRequirement_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.documentRequirement_insert);
});
```

## UpdateDocumentRequirement
You can execute the `UpdateDocumentRequirement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateDocumentRequirement(vars: UpdateDocumentRequirementVariables): MutationPromise<UpdateDocumentRequirementData, UpdateDocumentRequirementVariables>;

interface UpdateDocumentRequirementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateDocumentRequirementVariables): MutationRef<UpdateDocumentRequirementData, UpdateDocumentRequirementVariables>;
}
export const updateDocumentRequirementRef: UpdateDocumentRequirementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateDocumentRequirement(dc: DataConnect, vars: UpdateDocumentRequirementVariables): MutationPromise<UpdateDocumentRequirementData, UpdateDocumentRequirementVariables>;

interface UpdateDocumentRequirementRef {
  ...
  (dc: DataConnect, vars: UpdateDocumentRequirementVariables): MutationRef<UpdateDocumentRequirementData, UpdateDocumentRequirementVariables>;
}
export const updateDocumentRequirementRef: UpdateDocumentRequirementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateDocumentRequirementRef:
```typescript
const name = updateDocumentRequirementRef.operationName;
console.log(name);
```

### Variables
The `UpdateDocumentRequirement` mutation requires an argument of type `UpdateDocumentRequirementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateDocumentRequirementVariables {
  id: UUIDString;
  isMandatory: boolean;
}
```
### Return Type
Recall that executing the `UpdateDocumentRequirement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateDocumentRequirementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateDocumentRequirementData {
  documentRequirement_update?: DocumentRequirement_Key | null;
}
```
### Using `UpdateDocumentRequirement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateDocumentRequirement, UpdateDocumentRequirementVariables } from '@dataconnect/generated';

// The `UpdateDocumentRequirement` mutation requires an argument of type `UpdateDocumentRequirementVariables`:
const updateDocumentRequirementVars: UpdateDocumentRequirementVariables = {
  id: ..., 
  isMandatory: ..., 
};

// Call the `updateDocumentRequirement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateDocumentRequirement(updateDocumentRequirementVars);
// Variables can be defined inline as well.
const { data } = await updateDocumentRequirement({ id: ..., isMandatory: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateDocumentRequirement(dataConnect, updateDocumentRequirementVars);

console.log(data.documentRequirement_update);

// Or, you can use the `Promise` API.
updateDocumentRequirement(updateDocumentRequirementVars).then((response) => {
  const data = response.data;
  console.log(data.documentRequirement_update);
});
```

### Using `UpdateDocumentRequirement`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateDocumentRequirementRef, UpdateDocumentRequirementVariables } from '@dataconnect/generated';

// The `UpdateDocumentRequirement` mutation requires an argument of type `UpdateDocumentRequirementVariables`:
const updateDocumentRequirementVars: UpdateDocumentRequirementVariables = {
  id: ..., 
  isMandatory: ..., 
};

// Call the `updateDocumentRequirementRef()` function to get a reference to the mutation.
const ref = updateDocumentRequirementRef(updateDocumentRequirementVars);
// Variables can be defined inline as well.
const ref = updateDocumentRequirementRef({ id: ..., isMandatory: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateDocumentRequirementRef(dataConnect, updateDocumentRequirementVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.documentRequirement_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.documentRequirement_update);
});
```

## DeleteDocumentRequirement
You can execute the `DeleteDocumentRequirement` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteDocumentRequirement(vars: DeleteDocumentRequirementVariables): MutationPromise<DeleteDocumentRequirementData, DeleteDocumentRequirementVariables>;

interface DeleteDocumentRequirementRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteDocumentRequirementVariables): MutationRef<DeleteDocumentRequirementData, DeleteDocumentRequirementVariables>;
}
export const deleteDocumentRequirementRef: DeleteDocumentRequirementRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteDocumentRequirement(dc: DataConnect, vars: DeleteDocumentRequirementVariables): MutationPromise<DeleteDocumentRequirementData, DeleteDocumentRequirementVariables>;

interface DeleteDocumentRequirementRef {
  ...
  (dc: DataConnect, vars: DeleteDocumentRequirementVariables): MutationRef<DeleteDocumentRequirementData, DeleteDocumentRequirementVariables>;
}
export const deleteDocumentRequirementRef: DeleteDocumentRequirementRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteDocumentRequirementRef:
```typescript
const name = deleteDocumentRequirementRef.operationName;
console.log(name);
```

### Variables
The `DeleteDocumentRequirement` mutation requires an argument of type `DeleteDocumentRequirementVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteDocumentRequirementVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteDocumentRequirement` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteDocumentRequirementData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteDocumentRequirementData {
  documentRequirement_delete?: DocumentRequirement_Key | null;
}
```
### Using `DeleteDocumentRequirement`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteDocumentRequirement, DeleteDocumentRequirementVariables } from '@dataconnect/generated';

// The `DeleteDocumentRequirement` mutation requires an argument of type `DeleteDocumentRequirementVariables`:
const deleteDocumentRequirementVars: DeleteDocumentRequirementVariables = {
  id: ..., 
};

// Call the `deleteDocumentRequirement()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteDocumentRequirement(deleteDocumentRequirementVars);
// Variables can be defined inline as well.
const { data } = await deleteDocumentRequirement({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteDocumentRequirement(dataConnect, deleteDocumentRequirementVars);

console.log(data.documentRequirement_delete);

// Or, you can use the `Promise` API.
deleteDocumentRequirement(deleteDocumentRequirementVars).then((response) => {
  const data = response.data;
  console.log(data.documentRequirement_delete);
});
```

### Using `DeleteDocumentRequirement`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteDocumentRequirementRef, DeleteDocumentRequirementVariables } from '@dataconnect/generated';

// The `DeleteDocumentRequirement` mutation requires an argument of type `DeleteDocumentRequirementVariables`:
const deleteDocumentRequirementVars: DeleteDocumentRequirementVariables = {
  id: ..., 
};

// Call the `deleteDocumentRequirementRef()` function to get a reference to the mutation.
const ref = deleteDocumentRequirementRef(deleteDocumentRequirementVars);
// Variables can be defined inline as well.
const ref = deleteDocumentRequirementRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteDocumentRequirementRef(dataConnect, deleteDocumentRequirementVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.documentRequirement_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.documentRequirement_delete);
});
```

## CreateFeeStructure
You can execute the `CreateFeeStructure` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createFeeStructure(vars: CreateFeeStructureVariables): MutationPromise<CreateFeeStructureData, CreateFeeStructureVariables>;

interface CreateFeeStructureRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeStructureVariables): MutationRef<CreateFeeStructureData, CreateFeeStructureVariables>;
}
export const createFeeStructureRef: CreateFeeStructureRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFeeStructure(dc: DataConnect, vars: CreateFeeStructureVariables): MutationPromise<CreateFeeStructureData, CreateFeeStructureVariables>;

interface CreateFeeStructureRef {
  ...
  (dc: DataConnect, vars: CreateFeeStructureVariables): MutationRef<CreateFeeStructureData, CreateFeeStructureVariables>;
}
export const createFeeStructureRef: CreateFeeStructureRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFeeStructureRef:
```typescript
const name = createFeeStructureRef.operationName;
console.log(name);
```

### Variables
The `CreateFeeStructure` mutation requires an argument of type `CreateFeeStructureVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFeeStructureVariables {
  amount: number;
  currency: string;
  servId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateFeeStructure` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFeeStructureData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFeeStructureData {
  feeStructure_insert: FeeStructure_Key;
}
```
### Using `CreateFeeStructure`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFeeStructure, CreateFeeStructureVariables } from '@dataconnect/generated';

// The `CreateFeeStructure` mutation requires an argument of type `CreateFeeStructureVariables`:
const createFeeStructureVars: CreateFeeStructureVariables = {
  amount: ..., 
  currency: ..., 
  servId: ..., 
};

// Call the `createFeeStructure()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFeeStructure(createFeeStructureVars);
// Variables can be defined inline as well.
const { data } = await createFeeStructure({ amount: ..., currency: ..., servId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFeeStructure(dataConnect, createFeeStructureVars);

console.log(data.feeStructure_insert);

// Or, you can use the `Promise` API.
createFeeStructure(createFeeStructureVars).then((response) => {
  const data = response.data;
  console.log(data.feeStructure_insert);
});
```

### Using `CreateFeeStructure`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFeeStructureRef, CreateFeeStructureVariables } from '@dataconnect/generated';

// The `CreateFeeStructure` mutation requires an argument of type `CreateFeeStructureVariables`:
const createFeeStructureVars: CreateFeeStructureVariables = {
  amount: ..., 
  currency: ..., 
  servId: ..., 
};

// Call the `createFeeStructureRef()` function to get a reference to the mutation.
const ref = createFeeStructureRef(createFeeStructureVars);
// Variables can be defined inline as well.
const ref = createFeeStructureRef({ amount: ..., currency: ..., servId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFeeStructureRef(dataConnect, createFeeStructureVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeStructure_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeStructure_insert);
});
```

## UpdateFeeStructure
You can execute the `UpdateFeeStructure` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateFeeStructure(vars: UpdateFeeStructureVariables): MutationPromise<UpdateFeeStructureData, UpdateFeeStructureVariables>;

interface UpdateFeeStructureRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateFeeStructureVariables): MutationRef<UpdateFeeStructureData, UpdateFeeStructureVariables>;
}
export const updateFeeStructureRef: UpdateFeeStructureRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateFeeStructure(dc: DataConnect, vars: UpdateFeeStructureVariables): MutationPromise<UpdateFeeStructureData, UpdateFeeStructureVariables>;

interface UpdateFeeStructureRef {
  ...
  (dc: DataConnect, vars: UpdateFeeStructureVariables): MutationRef<UpdateFeeStructureData, UpdateFeeStructureVariables>;
}
export const updateFeeStructureRef: UpdateFeeStructureRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateFeeStructureRef:
```typescript
const name = updateFeeStructureRef.operationName;
console.log(name);
```

### Variables
The `UpdateFeeStructure` mutation requires an argument of type `UpdateFeeStructureVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateFeeStructureVariables {
  id: UUIDString;
  amount: number;
}
```
### Return Type
Recall that executing the `UpdateFeeStructure` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateFeeStructureData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateFeeStructureData {
  feeStructure_update?: FeeStructure_Key | null;
}
```
### Using `UpdateFeeStructure`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateFeeStructure, UpdateFeeStructureVariables } from '@dataconnect/generated';

// The `UpdateFeeStructure` mutation requires an argument of type `UpdateFeeStructureVariables`:
const updateFeeStructureVars: UpdateFeeStructureVariables = {
  id: ..., 
  amount: ..., 
};

// Call the `updateFeeStructure()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateFeeStructure(updateFeeStructureVars);
// Variables can be defined inline as well.
const { data } = await updateFeeStructure({ id: ..., amount: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateFeeStructure(dataConnect, updateFeeStructureVars);

console.log(data.feeStructure_update);

// Or, you can use the `Promise` API.
updateFeeStructure(updateFeeStructureVars).then((response) => {
  const data = response.data;
  console.log(data.feeStructure_update);
});
```

### Using `UpdateFeeStructure`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateFeeStructureRef, UpdateFeeStructureVariables } from '@dataconnect/generated';

// The `UpdateFeeStructure` mutation requires an argument of type `UpdateFeeStructureVariables`:
const updateFeeStructureVars: UpdateFeeStructureVariables = {
  id: ..., 
  amount: ..., 
};

// Call the `updateFeeStructureRef()` function to get a reference to the mutation.
const ref = updateFeeStructureRef(updateFeeStructureVars);
// Variables can be defined inline as well.
const ref = updateFeeStructureRef({ id: ..., amount: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateFeeStructureRef(dataConnect, updateFeeStructureVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeStructure_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeStructure_update);
});
```

## DeleteFeeStructure
You can execute the `DeleteFeeStructure` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteFeeStructure(vars: DeleteFeeStructureVariables): MutationPromise<DeleteFeeStructureData, DeleteFeeStructureVariables>;

interface DeleteFeeStructureRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteFeeStructureVariables): MutationRef<DeleteFeeStructureData, DeleteFeeStructureVariables>;
}
export const deleteFeeStructureRef: DeleteFeeStructureRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteFeeStructure(dc: DataConnect, vars: DeleteFeeStructureVariables): MutationPromise<DeleteFeeStructureData, DeleteFeeStructureVariables>;

interface DeleteFeeStructureRef {
  ...
  (dc: DataConnect, vars: DeleteFeeStructureVariables): MutationRef<DeleteFeeStructureData, DeleteFeeStructureVariables>;
}
export const deleteFeeStructureRef: DeleteFeeStructureRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteFeeStructureRef:
```typescript
const name = deleteFeeStructureRef.operationName;
console.log(name);
```

### Variables
The `DeleteFeeStructure` mutation requires an argument of type `DeleteFeeStructureVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteFeeStructureVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteFeeStructure` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteFeeStructureData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteFeeStructureData {
  feeStructure_delete?: FeeStructure_Key | null;
}
```
### Using `DeleteFeeStructure`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteFeeStructure, DeleteFeeStructureVariables } from '@dataconnect/generated';

// The `DeleteFeeStructure` mutation requires an argument of type `DeleteFeeStructureVariables`:
const deleteFeeStructureVars: DeleteFeeStructureVariables = {
  id: ..., 
};

// Call the `deleteFeeStructure()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteFeeStructure(deleteFeeStructureVars);
// Variables can be defined inline as well.
const { data } = await deleteFeeStructure({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteFeeStructure(dataConnect, deleteFeeStructureVars);

console.log(data.feeStructure_delete);

// Or, you can use the `Promise` API.
deleteFeeStructure(deleteFeeStructureVars).then((response) => {
  const data = response.data;
  console.log(data.feeStructure_delete);
});
```

### Using `DeleteFeeStructure`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteFeeStructureRef, DeleteFeeStructureVariables } from '@dataconnect/generated';

// The `DeleteFeeStructure` mutation requires an argument of type `DeleteFeeStructureVariables`:
const deleteFeeStructureVars: DeleteFeeStructureVariables = {
  id: ..., 
};

// Call the `deleteFeeStructureRef()` function to get a reference to the mutation.
const ref = deleteFeeStructureRef(deleteFeeStructureVars);
// Variables can be defined inline as well.
const ref = deleteFeeStructureRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteFeeStructureRef(dataConnect, deleteFeeStructureVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.feeStructure_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.feeStructure_delete);
});
```

## SaveService
You can execute the `SaveService` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
saveService(vars: SaveServiceVariables): MutationPromise<SaveServiceData, SaveServiceVariables>;

interface SaveServiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SaveServiceVariables): MutationRef<SaveServiceData, SaveServiceVariables>;
}
export const saveServiceRef: SaveServiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
saveService(dc: DataConnect, vars: SaveServiceVariables): MutationPromise<SaveServiceData, SaveServiceVariables>;

interface SaveServiceRef {
  ...
  (dc: DataConnect, vars: SaveServiceVariables): MutationRef<SaveServiceData, SaveServiceVariables>;
}
export const saveServiceRef: SaveServiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the saveServiceRef:
```typescript
const name = saveServiceRef.operationName;
console.log(name);
```

### Variables
The `SaveService` mutation requires an argument of type `SaveServiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SaveServiceVariables {
  servId: UUIDString;
  note?: string | null;
}
```
### Return Type
Recall that executing the `SaveService` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SaveServiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SaveServiceData {
  userSavedService_insert: UserSavedService_Key;
}
```
### Using `SaveService`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, saveService, SaveServiceVariables } from '@dataconnect/generated';

// The `SaveService` mutation requires an argument of type `SaveServiceVariables`:
const saveServiceVars: SaveServiceVariables = {
  servId: ..., 
  note: ..., // optional
};

// Call the `saveService()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await saveService(saveServiceVars);
// Variables can be defined inline as well.
const { data } = await saveService({ servId: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await saveService(dataConnect, saveServiceVars);

console.log(data.userSavedService_insert);

// Or, you can use the `Promise` API.
saveService(saveServiceVars).then((response) => {
  const data = response.data;
  console.log(data.userSavedService_insert);
});
```

### Using `SaveService`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, saveServiceRef, SaveServiceVariables } from '@dataconnect/generated';

// The `SaveService` mutation requires an argument of type `SaveServiceVariables`:
const saveServiceVars: SaveServiceVariables = {
  servId: ..., 
  note: ..., // optional
};

// Call the `saveServiceRef()` function to get a reference to the mutation.
const ref = saveServiceRef(saveServiceVars);
// Variables can be defined inline as well.
const ref = saveServiceRef({ servId: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = saveServiceRef(dataConnect, saveServiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.userSavedService_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.userSavedService_insert);
});
```

## UpdateSavedService
You can execute the `UpdateSavedService` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateSavedService(vars: UpdateSavedServiceVariables): MutationPromise<UpdateSavedServiceData, UpdateSavedServiceVariables>;

interface UpdateSavedServiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSavedServiceVariables): MutationRef<UpdateSavedServiceData, UpdateSavedServiceVariables>;
}
export const updateSavedServiceRef: UpdateSavedServiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateSavedService(dc: DataConnect, vars: UpdateSavedServiceVariables): MutationPromise<UpdateSavedServiceData, UpdateSavedServiceVariables>;

interface UpdateSavedServiceRef {
  ...
  (dc: DataConnect, vars: UpdateSavedServiceVariables): MutationRef<UpdateSavedServiceData, UpdateSavedServiceVariables>;
}
export const updateSavedServiceRef: UpdateSavedServiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateSavedServiceRef:
```typescript
const name = updateSavedServiceRef.operationName;
console.log(name);
```

### Variables
The `UpdateSavedService` mutation requires an argument of type `UpdateSavedServiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateSavedServiceVariables {
  id: UUIDString;
  note?: string | null;
}
```
### Return Type
Recall that executing the `UpdateSavedService` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateSavedServiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateSavedServiceData {
  userSavedService_update?: UserSavedService_Key | null;
}
```
### Using `UpdateSavedService`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateSavedService, UpdateSavedServiceVariables } from '@dataconnect/generated';

// The `UpdateSavedService` mutation requires an argument of type `UpdateSavedServiceVariables`:
const updateSavedServiceVars: UpdateSavedServiceVariables = {
  id: ..., 
  note: ..., // optional
};

// Call the `updateSavedService()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateSavedService(updateSavedServiceVars);
// Variables can be defined inline as well.
const { data } = await updateSavedService({ id: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateSavedService(dataConnect, updateSavedServiceVars);

console.log(data.userSavedService_update);

// Or, you can use the `Promise` API.
updateSavedService(updateSavedServiceVars).then((response) => {
  const data = response.data;
  console.log(data.userSavedService_update);
});
```

### Using `UpdateSavedService`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateSavedServiceRef, UpdateSavedServiceVariables } from '@dataconnect/generated';

// The `UpdateSavedService` mutation requires an argument of type `UpdateSavedServiceVariables`:
const updateSavedServiceVars: UpdateSavedServiceVariables = {
  id: ..., 
  note: ..., // optional
};

// Call the `updateSavedServiceRef()` function to get a reference to the mutation.
const ref = updateSavedServiceRef(updateSavedServiceVars);
// Variables can be defined inline as well.
const ref = updateSavedServiceRef({ id: ..., note: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateSavedServiceRef(dataConnect, updateSavedServiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.userSavedService_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.userSavedService_update);
});
```

## DeleteSavedService
You can execute the `DeleteSavedService` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteSavedService(vars: DeleteSavedServiceVariables): MutationPromise<DeleteSavedServiceData, DeleteSavedServiceVariables>;

interface DeleteSavedServiceRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteSavedServiceVariables): MutationRef<DeleteSavedServiceData, DeleteSavedServiceVariables>;
}
export const deleteSavedServiceRef: DeleteSavedServiceRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteSavedService(dc: DataConnect, vars: DeleteSavedServiceVariables): MutationPromise<DeleteSavedServiceData, DeleteSavedServiceVariables>;

interface DeleteSavedServiceRef {
  ...
  (dc: DataConnect, vars: DeleteSavedServiceVariables): MutationRef<DeleteSavedServiceData, DeleteSavedServiceVariables>;
}
export const deleteSavedServiceRef: DeleteSavedServiceRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteSavedServiceRef:
```typescript
const name = deleteSavedServiceRef.operationName;
console.log(name);
```

### Variables
The `DeleteSavedService` mutation requires an argument of type `DeleteSavedServiceVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteSavedServiceVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteSavedService` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteSavedServiceData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteSavedServiceData {
  userSavedService_delete?: UserSavedService_Key | null;
}
```
### Using `DeleteSavedService`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteSavedService, DeleteSavedServiceVariables } from '@dataconnect/generated';

// The `DeleteSavedService` mutation requires an argument of type `DeleteSavedServiceVariables`:
const deleteSavedServiceVars: DeleteSavedServiceVariables = {
  id: ..., 
};

// Call the `deleteSavedService()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteSavedService(deleteSavedServiceVars);
// Variables can be defined inline as well.
const { data } = await deleteSavedService({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteSavedService(dataConnect, deleteSavedServiceVars);

console.log(data.userSavedService_delete);

// Or, you can use the `Promise` API.
deleteSavedService(deleteSavedServiceVars).then((response) => {
  const data = response.data;
  console.log(data.userSavedService_delete);
});
```

### Using `DeleteSavedService`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteSavedServiceRef, DeleteSavedServiceVariables } from '@dataconnect/generated';

// The `DeleteSavedService` mutation requires an argument of type `DeleteSavedServiceVariables`:
const deleteSavedServiceVars: DeleteSavedServiceVariables = {
  id: ..., 
};

// Call the `deleteSavedServiceRef()` function to get a reference to the mutation.
const ref = deleteSavedServiceRef(deleteSavedServiceVars);
// Variables can be defined inline as well.
const ref = deleteSavedServiceRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteSavedServiceRef(dataConnect, deleteSavedServiceVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.userSavedService_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.userSavedService_delete);
});
```

