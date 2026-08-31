export const cPrograms = {
  "First Fit": {
    explanation: "Scan memory blocks from the beginning and place each process in the first block that is large enough.",
    io: "Input: number of blocks, block sizes, number of processes, process sizes. Output: block number assigned to each process.",
    code: `#include <stdio.h>

int main() {
    int blocks[20], process[20], allocation[20];
    int m, n;

    printf("Enter number of memory blocks: ");
    scanf("%d", &m);

    printf("Enter block sizes:\\n");
    for (int i = 0; i < m; i++)
        scanf("%d", &blocks[i]);

    printf("Enter number of processes: ");
    scanf("%d", &n);

    printf("Enter process sizes:\\n");
    for (int i = 0; i < n; i++) {
        scanf("%d", &process[i]);
        allocation[i] = -1;
    }

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (blocks[j] >= process[i]) {
                allocation[i] = j;
                blocks[j] -= process[i];
                break;
            }
        }
    }

    printf("\\nProcess\\tSize\\tBlock\\n");
    for (int i = 0; i < n; i++) {
        printf("P%d\\t%d\\t", i + 1, process[i]);
        if (allocation[i] != -1)
            printf("%d\\n", allocation[i] + 1);
        else
            printf("Not allocated\\n");
    }

    return 0;
}`
  },
  "Best Fit": {
    explanation: "For each process, inspect all blocks and choose the smallest block that can hold it.",
    io: "Input: number of blocks, block sizes, number of processes, process sizes. Output: best-fitting block for each process.",
    code: `#include <stdio.h>

int main() {
    int blocks[20], process[20], allocation[20];
    int m, n;

    printf("Enter number of memory blocks: ");
    scanf("%d", &m);

    printf("Enter block sizes:\\n");
    for (int i = 0; i < m; i++)
        scanf("%d", &blocks[i]);

    printf("Enter number of processes: ");
    scanf("%d", &n);

    printf("Enter process sizes:\\n");
    for (int i = 0; i < n; i++) {
        scanf("%d", &process[i]);
        allocation[i] = -1;
    }

    for (int i = 0; i < n; i++) {
        int best = -1;

        for (int j = 0; j < m; j++) {
            if (blocks[j] >= process[i]) {
                if (best == -1 || blocks[j] < blocks[best])
                    best = j;
            }
        }

        if (best != -1) {
            allocation[i] = best;
            blocks[best] -= process[i];
        }
    }

    printf("\\nProcess\\tSize\\tBlock\\n");
    for (int i = 0; i < n; i++) {
        printf("P%d\\t%d\\t", i + 1, process[i]);
        if (allocation[i] != -1)
            printf("%d\\n", allocation[i] + 1);
        else
            printf("Not allocated\\n");
    }

    return 0;
}`
  },
  "Worst Fit": {
    explanation: "For each process, find the largest currently available block and use it if it is large enough.",
    io: "Input: block sizes and process sizes. Output: largest suitable block chosen for each process.",
    code: `#include <stdio.h>

int main() {
    int blocks[20], process[20], allocation[20];
    int m, n;

    printf("Enter number of memory blocks: ");
    scanf("%d", &m);

    printf("Enter block sizes:\\n");
    for (int i = 0; i < m; i++)
        scanf("%d", &blocks[i]);

    printf("Enter number of processes: ");
    scanf("%d", &n);

    printf("Enter process sizes:\\n");
    for (int i = 0; i < n; i++) {
        scanf("%d", &process[i]);
        allocation[i] = -1;
    }

    for (int i = 0; i < n; i++) {
        int worst = -1;

        for (int j = 0; j < m; j++) {
            if (blocks[j] >= process[i]) {
                if (worst == -1 || blocks[j] > blocks[worst])
                    worst = j;
            }
        }

        if (worst != -1) {
            allocation[i] = worst;
            blocks[worst] -= process[i];
        }
    }

    printf("\\nProcess\\tSize\\tBlock\\n");
    for (int i = 0; i < n; i++) {
        printf("P%d\\t%d\\t", i + 1, process[i]);
        if (allocation[i] != -1)
            printf("%d\\n", allocation[i] + 1);
        else
            printf("Not allocated\\n");
    }

    return 0;
}`
  },
  "Next Fit": {
    explanation: "Like First Fit, but the next search begins near where the previous successful allocation occurred.",
    io: "Input: block sizes and process sizes. Output: block selected using a circular search.",
    code: `#include <stdio.h>

int main() {
    int blocks[20], process[20], allocation[20];
    int m, n, pointer = 0;

    printf("Enter number of memory blocks: ");
    scanf("%d", &m);

    printf("Enter block sizes:\\n");
    for (int i = 0; i < m; i++)
        scanf("%d", &blocks[i]);

    printf("Enter number of processes: ");
    scanf("%d", &n);

    printf("Enter process sizes:\\n");
    for (int i = 0; i < n; i++) {
        scanf("%d", &process[i]);
        allocation[i] = -1;
    }

    for (int i = 0; i < n; i++) {
        int checked = 0;

        while (checked < m) {
            int j = (pointer + checked) % m;

            if (blocks[j] >= process[i]) {
                allocation[i] = j;
                blocks[j] -= process[i];
                pointer = j;
                break;
            }

            checked++;
        }
    }

    printf("\\nProcess\\tSize\\tBlock\\n");
    for (int i = 0; i < n; i++) {
        printf("P%d\\t%d\\t", i + 1, process[i]);
        if (allocation[i] != -1)
            printf("%d\\n", allocation[i] + 1);
        else
            printf("Not allocated\\n");
    }

    return 0;
}`
  }
};
