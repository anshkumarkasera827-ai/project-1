# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createCategory, getCategory, listCategories, updateCategory, deleteCategory, createService, getService, listServices, updateService, deleteService } from '@dataconnect/generated';


// Operation CreateCategory: 
const { data } = await CreateCategory(dataConnect);

// Operation GetCategory:  For variables, look at type GetCategoryVars in ../index.d.ts
const { data } = await GetCategory(dataConnect, getCategoryVars);

// Operation ListCategories: 
const { data } = await ListCategories(dataConnect);

// Operation UpdateCategory:  For variables, look at type UpdateCategoryVars in ../index.d.ts
const { data } = await UpdateCategory(dataConnect, updateCategoryVars);

// Operation DeleteCategory:  For variables, look at type DeleteCategoryVars in ../index.d.ts
const { data } = await DeleteCategory(dataConnect, deleteCategoryVars);

// Operation CreateService:  For variables, look at type CreateServiceVars in ../index.d.ts
const { data } = await CreateService(dataConnect, createServiceVars);

// Operation GetService:  For variables, look at type GetServiceVars in ../index.d.ts
const { data } = await GetService(dataConnect, getServiceVars);

// Operation ListServices: 
const { data } = await ListServices(dataConnect);

// Operation UpdateService:  For variables, look at type UpdateServiceVars in ../index.d.ts
const { data } = await UpdateService(dataConnect, updateServiceVars);

// Operation DeleteService:  For variables, look at type DeleteServiceVars in ../index.d.ts
const { data } = await DeleteService(dataConnect, deleteServiceVars);


```