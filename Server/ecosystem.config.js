module.exports = {
    apps : [{
      name: 'hybrid_server_serve',
      script: './src/server.js',
      // Options reference: https://pm2.io/doc/en/runtime/reference/ecosystem-file/
      instances: 1,
      autorestart: true,
      ignore_watch : [".git", "logs", "node_modules", "views", "public"],
      max_memory_restart: '1G',
      time: true,
      env: {
        NODE_ENV: 'development',
        watch: true
      },
      env_production: {
        NODE_ENV: 'production',
        watch: false
      },
      out_file: "./logs/out_log",
      error_file: "./logs/error_log"
    }]
  };

  