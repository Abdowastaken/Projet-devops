<?php

class Database {
    private string $host = 'db';
    private string $dbName = 'app_db';
    private string $username = 'root';
    private string $password = 'rootpassword';

    public function getConnection(): PDO {
        $dsn = "mysql:host={$this->host};dbname={$this->dbName};charset=utf8mb4";
        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ];
        return new PDO($dsn, $this->username, $this->password, $options);
    }
}