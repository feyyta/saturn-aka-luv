# **************************************************************************** #
#                                                                              #
#                                                         :::      ::::::::    #
#    Makefile                                           :+:      :+:    :+:    #
#                                                     +:+ +:+         +:+      #
#    By: mcastrat <mcastrat@student.42belgium.be    +#+  +:+       +#+         #
#                                                 +#+#+#+#+#+   +#+            #
#    Created: 2026/01/09 02:38:46 by mcastrat          #+#    #+#              #
#    Updated: 2026/01/09 03:47:40 by mcastrat         ###   ########.fr        #
#                                                                              #
# **************************************************************************** #

PORT = 1667
URL = http://localhost:$(PORT)
PID_FILE = .server.pid

all:
	@if lsof -Pi :$(PORT) -sTCP:LISTEN -t >/dev/null 2>&1; then \
		echo "serv on $(URL)"; \
	else \
		python3 -m http.server $(PORT) > /dev/null 2>&1 & echo $$!; \
		sleep 1; \
		echo "serv on $(URL)"; \
	fi

clean:
	@rm -f $(PID_FILE)
	@rm -rf __pycache__
	@echo "cleann"

fclean: clean
	@if [ -f $(PID_FILE) ]; then \
		kill $$(cat $(PID_FILE)) 2>/dev/null || true; \
		rm -f $(PID_FILE); \
	fi
	@if lsof -Pi :$(PORT) -sTCP:LISTEN -t >/dev/null 2>&1; then \
		kill $$(lsof -t -i:$(PORT)) 2>/dev/null || true; \
	fi
	@echo "killd"

re: fclean all

.PHONY: all clean fclean re
