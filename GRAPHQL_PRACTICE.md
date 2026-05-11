# GraphQL Practice Guide - NestJS (Schema-First + Code-First)

## 📋 Overview
This practice covers building GraphQL APIs in NestJS using two different approaches:
- **Part A**: Schema-First (write `.graphql` files, then implement resolvers)
- **Part B**: Code-First (write TypeScript decorators, schema auto-generates)

You'll implement the same GraphQL API with Query, Mutations, and Relation fields twice using both approaches.

---

## ✅ Prerequisites
- Project runs: `npm run start:dev`
- DB is connected (SQLite in this case)
- REST endpoints work for Category/Product

---

## 🚀 Getting Started

### Current Setup Status
✅ GraphQL packages installed
✅ GraphQLModule configured in `AppModule`
✅ Category & Product modules created (REST endpoints ready)
✅ Schema-first setup complete
✅ Code-first setup ready

---

## 📍 Checkpoint 0: Verify GraphQL Playground
1. Run: `npm run start:dev`
2. Open: http://localhost:3000/graphql
3. You should see the GraphQL Playground

---

## 🟢 Part A: Schema-First GraphQL

### Current Status: ✅ READY
- Schema file: `src/graphql/schema/shop.graphql`
- Resolvers: 
  - `src/graphql/resolvers/category.resolver.ts`
  - `src/graphql/resolvers/product.resolver.ts`
- Module: `src/graphql/graphql.module.ts`

### How to Test Schema-First

The schema-first setup is **already enabled** in `app.module.ts`. Just run:

```bash
npm run start:dev
```

Then open http://localhost:3000/graphql and try these queries:

#### ✅ Checkpoint A1: Query Categories
```graphql
query {
  categories {
    id
    name
  }
}
```

#### ✅ Checkpoint A2: Query Products with Category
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

#### ✅ Checkpoint A3: Create Category
```graphql
mutation {
  createCategory(name: "Electronics") { 
    id 
    name 
  }
}
```

#### ✅ Checkpoint A4: Create Product
```graphql
mutation {
  createProduct(
    name: "iPhone 14"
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

## 🟡 Part B: Code-First GraphQL

### How to Switch to Code-First

1. Open `src/app.module.ts`
2. Comment out these lines (SCHEMA-FIRST config):
   ```typescript
   typePaths: [join(process.cwd(), 'src/graphql/schema/*.graphql')],
   ```
3. Uncomment these lines (CODE-FIRST config):
   ```typescript
   autoSchemaFile: join(process.cwd(), 'src/graphql/schema.gql'),
   ```

4. Comment out the GraphQL module import:
   ```typescript
   GraphqlModule, // Use for schema-first
   ```
5. Uncomment the code-first module import:
   ```typescript
   GraphqlCodeFirstModule, // Use for code-first
   ```

6. Restart the server: `npm run start:dev`

### ✅ Checkpoint B0: Auto-Generated Schema
After switching to code-first:
- A new file will be generated: `src/graphql/schema.gql`
- This is the **auto-generated schema** from TypeScript decorators
- Compare it with the manual `shop.graphql` - they should be equivalent!

### Code-First File Structure
- **Types**: `src/graphql/types/`
  - `category.type.ts` - `@ObjectType()` decorator
  - `product.type.ts` - `@ObjectType()` decorator
- **Inputs**: `src/graphql/inputs/`
  - `create-product.input.ts` - `@InputType()` decorator
- **Resolvers**: `src/graphql/resolvers/`
  - `category.codefirst.resolver.ts` - Code-first resolver
  - `product.codefirst.resolver.ts` - Code-first resolver with relation field

### ✅ Checkpoint B1-B4: Run Same Queries
Use the **same queries as Part A** - they work identically!

---

## 📊 Key Differences: Schema-First vs Code-First

| Aspect | Schema-First | Code-First |
|--------|--------------|-----------|
| **Where to start** | Write `.graphql` files | Write TypeScript decorators |
| **Schema source** | Manual `.graphql` file | Auto-generated from TypeScript |
| **Type safety** | Resolver must implement schema | Types come from decorators |
| **Frontend collaboration** | Easy to share `.graphql` files | Share generated schema |
| **Refactoring** | Update schema + resolver | Just update TypeScript |
| **Learning curve** | Familiar (GraphQL first) | Type-driven (TypeScript first) |

---

## 🎓 Reflection Questions

### Q1: Schema Mismatch
**Q: In schema-first, what happens if resolver name doesn't match schema?**

A: The query/mutation becomes unavailable. For example, if schema defines `createCategory` but resolver method is named `addCategory`, GraphQL won't find it.

### Q2: Type Generation
**Q: In code-first, where do types and inputs come from?**

A: From TypeScript decorators:
- `@ObjectType()` generates GraphQL types
- `@InputType()` generates input types
- `@Field()` decorators define fields and their types

### Q3: Frontend Collaboration
**Q: Which approach is easier for frontend team collaboration?**

A: **Schema-first** - Frontend devs can read the `.graphql` file directly without understanding TypeScript.

### Q4: Refactoring
**Q: Which approach is easier for refactoring in TypeScript?**

A: **Code-first** - When you rename a TypeScript class property, refactoring tools automatically update everything. With schema-first, you need to manually update both `.graphql` and resolver files.

---

## 🏆 Mini Challenge: Add Product Search

### Challenge: Add `productsByCategory(categoryId: ID!)`

#### For Schema-First:
1. Update `src/graphql/schema/shop.graphql`:
   ```graphql
   type Query {
     categories: [Category!]!
     products: [Product!]!
     product(id: ID!): Product
     productsByCategory(categoryId: ID!): [Product!]!
   }
   ```

2. Add method to `src/graphql/resolvers/product.resolver.ts`:
   ```typescript
   @Query('productsByCategory')
   productsByCategory(@Args('categoryId') categoryId: string) {
     return this.productService.findByCategory(Number(categoryId));
   }
   ```

#### For Code-First:
Add method to `src/graphql/resolvers/product.codefirst.resolver.ts`:
```typescript
@Query(() => [ProductType])
productsByCategory(@Args('categoryId') categoryId: number) {
  return this.productService.findByCategory(categoryId);
}
```

#### Test:
```graphql
query {
  productsByCategory(categoryId: "1") {
    id
    name
    price
    category { name }
  }
}
```

---

## 📝 Deliverables

### 1. Screenshots
- [ ] Screenshot of Playground showing products query with category relation

### 2. Git Commits
```bash
git add .
git commit -m "schema-first GraphQL working"
git commit -m "code-first GraphQL working"
```

### 3. Reflection Notes
Create `GRAPHQL_REFLECTION.md`:
```markdown
# GraphQL Practice Reflection

## Which approach did I prefer?
- [ ] Schema-First
- [ ] Code-First
- [ ] Both have merits

## Why?
[Your explanation]

## Challenges faced:
[List any issues and how you solved them]

## Key learnings:
[What did you learn about GraphQL and NestJS]
```

---

## 🐛 Troubleshooting

### Issue: "Cannot find module '@nestjs/graphql'"
**Solution**: Run `npm i @nestjs/graphql graphql @apollo/server @nestjs/apollo`

### Issue: GraphQL Playground not loading
**Solution**: Restart the dev server, the playground is at http://localhost:3000/graphql

### Issue: Queries returning null
**Solution**: Check that Category/Product services have data. Create a test category first:
```graphql
mutation {
  createCategory(name: "Test") { id name }
}
```

### Issue: "autoSchemaFile not generating"
**Solution**: Make sure to use `@ObjectType()` decorators on types and restart the server

---

## 📚 Files Summary

```
src/graphql/
├── schema/
│   └── shop.graphql               # Schema-first: GraphQL schema
├── types/
│   ├── category.type.ts           # Code-first: Category type
│   └── product.type.ts            # Code-first: Product type
├── inputs/
│   └── create-product.input.ts    # Code-first: Input types
├── resolvers/
│   ├── category.resolver.ts       # Schema-first resolver
│   ├── product.resolver.ts        # Schema-first resolver (with relations)
│   ├── category.codefirst.resolver.ts   # Code-first resolver
│   └── product.codefirst.resolver.ts    # Code-first resolver (with relations)
├── graphql.module.ts              # Schema-first module
└── graphql-codefirst.module.ts    # Code-first module
```

---

## ✨ Next Steps

1. ✅ **Verify Part A works** (schema-first)
2. ✅ **Switch to Part B** (code-first)
3. ✅ **Compare the two approaches**
4. 📝 **Answer reflection questions**
5. 🎯 **Complete mini challenge**
6. 📤 **Submit deliverables**

---

## 🎯 Learning Outcomes

After this practice, you should understand:
- ✅ How to set up GraphQL in NestJS
- ✅ Schema-first approach: Start with GraphQL, write resolvers
- ✅ Code-first approach: Start with TypeScript, generate schema
- ✅ Relation fields in GraphQL: `@ResolveField()`
- ✅ Queries and Mutations
- ✅ When to use each approach
- ✅ Auto-schema generation

Happy coding! 🚀
