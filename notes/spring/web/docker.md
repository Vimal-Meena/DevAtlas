```bash
docker run -p 3306:3306 --name=jobportal_db -e MYSQL_ROOT_PASSWORD=root -e MySQL_DATABASE=jobportal -d mysql
docker run -p 3306:3306 --name=jobportal_db -e MYSQL_ROOT_PASSWORD=root -e MySQL_DATABASE=jobportal -v /users/vimal/Desktop/mysqldb/jobportal-data -d mysql
```