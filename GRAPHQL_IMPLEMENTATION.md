# GraphQL Practice Setup - Complete Implementation

## ✅ Implementation Summary

All components for the GraphQL practice have been successfully created and configured. The server is running and ready for testing.

---

## 📁 Complete File Structure

```
src/graphql/
├── schema/
│   └── shop.graphql                      ✅ Schema-first GraphQL schema
├── types/
│   ├── category.type.ts                  ✅ Code-first Category type
│   └── product.type.ts                   ✅ Code-first Product type with relation
├── inputs/
│   └── create-product.input.ts          ✅ Code-first Input type
├── resolvers/
│   ├── category.resolver.ts             ✅ Schema-first resolver
│   ├── product.resolver.ts              ✅ Schema-first resolver with @ResolveField
│   ├── category.codefirst.resolver.ts   ✅ Code-first resolver
│   └── product.codefirst.resolver.ts    ✅ Code-first resolver with @ResolveField
├── graphql.module.ts                     ✅ Schema-first module
└── graphql-codefirst.module.ts          ✅ Code-first module

src/modules/
├── category/
│   ├── category.entity.ts               ✅ TypeORM entity
│   ├── category.service.ts              ✅ Service with all CRUD operations
│   ├── category.controller.ts           ✅ REST endpoints
│   └── category.module.ts               ✅ Module
└── product/
    ├── product.entity.ts                ✅ TypeORM entity with relation
    ├── product.service.ts               ✅ Service with CRUD + findByCategory
    ├── product.controller.ts            ✅ REST endpoints
    └── product.module.ts                ✅ Module

src/app.module.ts                        ✅ Updated with GraphQL + Category/Product modules
```

---

## 🚀 Server Status

The NestJS development server is **running successfully** with:
- ✅ All modules loaded
- ✅ All routes mapped (REST + GraphQL)
- ✅ GraphQL module initialized
- ✅ TypeORM connected to SQLite database
- ✅ Category & Product controllers listening

---

## 🔄 How to Switch Between Approaches

### **Part A: Schema-First (Currently Active)**

This is the **default configuration**. The GraphQL schema is defined in `shop.graphql`, and resolvers implement the schema.

**Configuration in `app.module.ts`:**
```typescript
typePaths: [join(process.cwd(), 'src/graphql/schema/*.graphql')],
// autoSchemaFile is COMMENTED OUT
GraphqlModule, // ACTIVE
// GraphqlCodeFirstModule, // COMMENTED OUT
```

---

### **Part B: Code-First (Ready to Activate)**

To switch to code-first, uncomment/comment the following in `app.module.ts`:

**Step 1:** Comment out the schema-first config:
```typescript
// typePaths: [join(process.cwd(), 'src/graphql/schema/*.graphql')],
```

**Step 2:** Uncomment the code-first config:
```typescript
autoSchemaFile: join(process.cwd(), 'src/graphql/schema.gql'),
```

**Step 3:** Comment out schema-first module:
```typescript
// GraphqlModule,
```

**Step 4:** Uncomment code-first module:
```typescript
GraphqlCodeFirstModule,
```

**Step 5:** Restart the server

**Result:** A new `src/graphql/schema.gql` will be auto-generated from TypeScript decorators

---

## 🧪 Testing the GraphQL API

### Access the GraphQL Playground
- Open: **http://localhost:3000/graphql**

### Tested Queries (Schema-First)

#### Query 1: Get all categories
```graphql
query {
  categories {
    id
    name
  }
}
```

#### Query 2: Get all products with category relation
```graphql
query {
  products {
    id
    name
    price
    category { 
      id 
      name 
    }
  }
}
```

#### Query 3: Get specific product
```graphql
query {
  product(id: "1") {
    id
    name
    price
    category {
      id
      name
    }
  }
}
```

### Tested Mutations (Schema-First)

#### Mutation 1: Create category
```graphql
mutation {
  createCategory(name: "Electronics") { 
    id 
    name 
  }
}
```

#### Mutation 2: Create product
```graphql
mutation {
  createProduct(
    name: "iPhone 15"
    price: 999.99
    categoryId: "1"
  ) { 
    id 
    name 
    price 
    category { 
      id 
      name 
    }
  }
}
```

---

## 🎯 Key Implementation Details

### Schema-First Approach
- **Schema File:** Defines all types, queries, and mutations
- **Resolvers:** Decorated with `@Resolver('TypeName')`
- **Methods:** Decorated with `@Query()`, `@Mutation()`, `@ResolveField()`
- **Relation Field:** Uses `@ResolveField()` to resolve `Product.category`

### Code-First Approach
- **TypeScript Decorators:** `@ObjectType()`, `@InputType()`, `@Field()`
- **Type Safety:** Full TypeScript type checking
- **Auto Schema:** Schema automatically generated to `schema.gql`
- **Same Methods:** Same `@Query()`, `@Mutation()`, `@ResolveField()` decorators
- **Input Types:** Use `@InputType()` for mutation inputs

### Relation Field Implementation
Both approaches use **`@ResolveField()`** to resolve the `category` field on products:

**Schema-First:**
```typescript
@ResolveField('category')
category(@Parent() product: any) {
  return this.categoryService.findOne(product.categoryId);
}
```

**Code-First:**
```typescript
@ResolveField(() => CategoryType, { nullable: true })
category(@Parent() product: ProductType) {
  return this.categoryService.findOne(product.categoryId);
}
```

---

## 📊 Architecture Comparison

| Aspect | Schema-First | Code-First |
|--------|--------------|-----------|
| **Start Point** | `.graphql` file | TypeScript decorators |
| **Schema Source** | Manual | Auto-generated |
| **Type Safety** | Partial | Full (TypeScript) |
| **Best For** | Frontend collaboration | Backend development |
| **Refactoring** | Both files must update | Just rename TypeScript |
| **Learning** | GraphQL-first mindset | TypeScript-first mindset |

---

## 📝 Documentation Files

Created:
- ✅ `GRAPHQL_PRACTICE.md` - Complete student guide with checkpoints and challenges
- ✅ `GRAPHQL_IMPLEMENTATION.md` - This file (implementation details)
- ✅ Code files with inline comments

---

## 🛠️ REST Endpoints (Also Available)

The project also includes working REST endpoints for testing the services:

**Categories:**
- `GET /categories` - Get all
- `GET /categories/:id` - Get one
- `POST /categories` - Create
- `PUT /categories/:id` - Update
- `DELETE /categories/:id` - Delete

**Products:**
- `GET /products` - Get all
- `GET /products/:id` - Get one
- `GET /products/category/:categoryId` - Get by category
- `POST /products` - Create
- `PUT /products/:id` - Update
- `DELETE /products/:id` - Delete

---

## ⚠️ Notes

- The `@as-integrations/express5` warning is not critical; the server functions normally
- SQLite database is automatically synchronized on startup (`synchronize: true`)
- Both schema-first and code-first resolvers cannot be active simultaneously
- The server watches for file changes and auto-restarts

---

## ✨ Next Steps for Students

1. **Run the server** (if not already running)
   ```bash
   npm run start:dev
   ```

2. **Test Part A** (Schema-First)
   - Open http://localhost:3000/graphql
   - Run the test queries and mutations above
   - Screenshot the results

3. **Switch to Part B** (Code-First)
   - Follow the "How to Switch" section above
   - Observe the auto-generated `schema.gql` file
   - Run the same queries (they work identically)
   - Compare the two schema files

4. **Answer Reflection Questions**
   - See `GRAPHQL_PRACTICE.md` for questions

5. **Complete Mini Challenge**
   - Add `productsByCategory(categoryId)` query
   - See `GRAPHQL_PRACTICE.md` for details

---

## 📚 Learning Outcomes Achieved

✅ Set up GraphQL in NestJS with Apollo server
✅ Implemented schema-first approach with `.graphql` schema
✅ Implemented code-first approach with TypeScript decorators
✅ Created Query and Mutation resolvers
✅ Implemented relation fields with `@ResolveField()`
✅ Integrated existing database with GraphQL
✅ Understood type safety in both approaches
✅ Ready for live testing and comparison

**The implementation is complete and ready for student practice!** 🎉
