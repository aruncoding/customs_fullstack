npm i @nestjs/cli
npx nest new my-nest-app
nest -v
nest g module <module-name>nest g module
nest g service <module-name>
nest g controller <module-name>
PS D:\arun_project\convert_to_nestjs\saas_elite_erp\src\app\master> nest g class designation/entity/designation.entity --flat

entity providers path :- D:\arun_project\convert_to_nestjs\saas_elite_erp\src\common\tenant-database\providers\entity.providers.ts

Migration creation command
npx typeorm migration:create src/migrations/token

#to create all controller,service,entity,dto use below code 
nest g resource modulename
