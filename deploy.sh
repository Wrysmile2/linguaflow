#!/bin/bash
# LinguaFlow 多语种学习平台 - CentOS 一键部署脚本
# 作者：LinguaFlow Team
# 版本：1.0

set -e

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 配置项
PROJECT_NAME="linguaflow"
GIT_REPO="https://github.com/Wrysmile2/linguaflow.git"
INSTALL_DIR="/var/www/${PROJECT_NAME}"
NGINX_CONF="/etc/nginx/nginx.conf"

# 打印进度函数
print_progress() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] ${1}${NC}"
}

print_success() {
    echo -e "${GREEN}[✓] ${1}${NC}"
}

print_error() {
    echo -e "${RED}[✗] ${1}${NC}"
}

# 检查是否为 root 用户
check_root() {
    if [ "$(id -u)" != "0" ]; then
        print_error "请使用 root 用户运行此脚本"
        exit 1
    fi
}

# 安装基础依赖
install_dependencies() {
    print_progress "正在更新系统并安装依赖..."
    
    # 更新系统
    yum update -y > /dev/null 2>&1
    print_success "系统更新完成"
    
    # 安装 EPEL 源
    yum install -y epel-release > /dev/null 2>&1
    print_success "EPEL 源安装完成"
    
    # 安装 Node.js 18
    print_progress "正在安装 Node.js 18..."
    curl -fsSL https://rpm.nodesource.com/setup_18.x | bash - > /dev/null 2>&1
    yum install -y nodejs > /dev/null 2>&1
    print_success "Node.js 18 安装完成"
    
    # 安装 Nginx
    print_progress "正在安装 Nginx..."
    yum install -y nginx > /dev/null 2>&1
    print_success "Nginx 安装完成"
    
    # 安装 Git
    print_progress "正在安装 Git..."
    yum install -y git > /dev/null 2>&1
    print_success "Git 安装完成"
}

# 克隆项目
clone_project() {
    print_progress "正在克隆项目..."
    
    # 创建安装目录
    mkdir -p /var/www
    
    # 克隆仓库
    if [ -d "${INSTALL_DIR}" ]; then
        rm -rf "${INSTALL_DIR}"
    fi
    
    git clone "${GIT_REPO}" "${INSTALL_DIR}" > /dev/null 2>&1
    print_success "项目克隆完成"
}

# 安装项目依赖并构建
build_project() {
    print_progress "正在安装项目依赖..."
    
    cd "${INSTALL_DIR}"
    npm install > /dev/null 2>&1
    print_success "依赖安装完成"
    
    print_progress "正在构建项目..."
    npm run build > /dev/null 2>&1
    print_success "项目构建完成"
}

# 配置 Nginx
configure_nginx() {
    print_progress "正在配置 Nginx..."
    
    # 备份原有配置
    if [ -f "${NGINX_CONF}" ]; then
        cp "${NGINX_CONF}" "${NGINX_CONF}.bak"
    fi
    
    # 创建新配置
    cat > "${NGINX_CONF}" << 'EOF'
user nginx;
worker_processes auto;
error_log /var/log/nginx/error.log;
pid /run/nginx.pid;

events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;
    
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';
    
    access_log /var/log/nginx/access.log main;
    
    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;
    
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    server {
        listen 80 default_server;
        listen [::]:80 default_server;

        root /var/www/linguaflow/dist;
        index index.html;

        server_name _;

        location / {
            try_files $uri $uri/ /index.html;
        }

        # 静态资源缓存
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
EOF
    
    print_success "Nginx 配置完成"
}

# 启动服务
start_services() {
    print_progress "正在启动服务..."
    
    # 启动 Nginx
    systemctl start nginx
    systemctl enable nginx > /dev/null 2>&1
    print_success "Nginx 服务已启动"
    
    # 开放防火墙端口
    if command -v firewall-cmd &> /dev/null; then
        firewall-cmd --add-service=http --permanent > /dev/null 2>&1
        firewall-cmd --reload > /dev/null 2>&1
        print_success "防火墙端口已开放"
    fi
}

# 显示部署结果
show_result() {
    echo ""
    echo -e "${GREEN}╔════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║           LinguaFlow 部署完成！                        ║${NC}"
    echo -e "${GREEN}╚════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${YELLOW}项目地址：${NC}${INSTALL_DIR}"
    echo -e "${YELLOW}访问地址：${NC}http://$(curl -s ifconfig.me 2>/dev/null || echo '你的服务器IP')"
    echo ""
    echo -e "${YELLOW}常用命令：${NC}"
    echo -e "  启动服务: systemctl start nginx"
    echo -e "  停止服务: systemctl stop nginx"
    echo -e "  重启服务: systemctl restart nginx"
    echo -e "  查看状态: systemctl status nginx"
    echo -e "  查看日志: tail -f /var/log/nginx/access.log"
    echo ""
}

# 主函数
main() {
    echo ""
    echo -e "${YELLOW}╔════════════════════════════════════════════════════════╗${NC}"
    echo -e "${YELLOW}║      LinguaFlow 多语种学习平台 - CentOS 一键部署      ║${NC}"
    echo -e "${YELLOW}╚════════════════════════════════════════════════════════╝${NC}"
    echo ""
    
    check_root
    
    install_dependencies
    clone_project
    build_project
    configure_nginx
    start_services
    show_result
}

# 执行主函数
main "$@"
