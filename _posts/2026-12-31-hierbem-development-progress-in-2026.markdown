---
layout: post
title: HierBEM Development Progress in 2026
date: 2026-12-31
categories: [thoughts]
tags: [hierbem]
mathjax: true
---

# English

**Performance improvement and refactoring are two themes of HierBEM development in 2026.**

-   Implemented complex-valued Helmholtz acoustic solvers for Dirichlet and Neumann boundary conditions. The class hierarchy of the operator preconditioners was refactored to handle both Laplace and Helmholtz problems.

-   Through performance profiling, bottlenecks in near-field Sauter quadrature and far-field matrix block assembly were identified. Solved a deadlock in the producer-consumer model when two or more consumer threads were used for the regular cell neighboring type.

-   Rebuilt HierBEM on Debian Trixie with deal.II 9.4.1 and CUDA 12, after coordinating the versions of GCC, CUDA Toolkit, and related libraries.

-   Linked HierBEM with Intel MKL and Julia 1.12. Solved the garbage collection problem when calling the Julia API.

-   Integrated `reflect-cpp` based configuration files into HierBEM, and later enabled baseline solvers to read control parameters, boundary conditions, manifolds, and mapping orders from the config file.

-   Refactored the three H-matrix assembly branches, namely the full-matrix branch, the H-matrix branch without the producer-consumer model, and the H-matrix branch with the producer-consumer model, by precomputing and storing mapping support points and cell values for the regular cell neighboring type. Low-level functions for Jacobian determinants, normal vectors, quadrature point coordinates, and surface curls were made platform-shared. For the two-sphere Laplace Dirichlet baseline with 4041 nodes and 4033 quadrangles, the wall time was reduced from 771 seconds to 75 seconds.

-   Implemented a fixed-size task buffer for assembling far-field H-matrix blocks, parallelized the construction of cluster trees and block cluster trees with TBB, and computed cluster diameters and inter-cluster distances from cuboids instead of point-pair distances. Improved the assembly efficiency when a far-field block is a zero matrix, which usually appears in the Galerkin matrix of the double-layer potential operator $$K $$ when the two flat panels for test and trial spaces are parallel.

-   Implemented accuracy-controlled far-field assembly by ACA: a starting rank and a maximum rank are set, and the far field matrix blocks grow dynamically during ACA iteration instead of preallocating a maximum memory.

-   Improved the accuracy of Laplace solvers. Mass matrices are now assembled with cell-dependent mapping objects, consistent with the H-matrix assembler. The variegated Neumann data on the two-sphere model was traced to this mapping inconsistency and to the mesh type; after the correction, the Dirichlet problem on blossom-recombine and subdivided quad meshes can be solved accurately.

-   Started the design and implementation of FEM/BEM coupled solver for the transient electro-quasistatic field:
    -   The symmetric coupling formulation was clarified.
    -   Configuration structures and CAD/mesh handling were prepared.
    -   The SDIRK23 time-stepping scheme, a singly diagonally implicit Runge-Kutta method with an embedded pair of orders 2 and 3, was implemented and verified for both scalar and multi-dimensional linear ODEs.
    -   Variant and block matrix classes were designed and implemented to hold a set of sparse FEM matrices together with BEM H-matrices.
    -   Associated BEM surface DoF support points with FEM volume DoF support points to machine accuracy. This was made possible by a new mapping class based on transfinite interpolation, which ensures that high-order surface mappings remain consistent with the boundary-face mappings used in the volume mesh.


# 中文

**2026 年，性能优化与代码重构是 HierBEM 开发工作的两条主线。**

-   实现了支持 Dirichlet 和 Neumann 边界条件的复值 Helmholtz 声学求解器。重构了算子预条件器的类继承体系，使其能够同时处理 Laplace 和 Helmholtz 问题。

-   通过性能分析，识别出近场 Sauter 求积和远场矩阵块组装中的性能瓶颈。解决了在常规单元邻接类型下，生产者－消费者模型使用两个或更多消费者线程时出现的死锁问题。

-   在协调 GCC、CUDA Toolkit 及相关库的版本之后，在 Debian Trixie 环境下，基于 deal.II 9.4.1 和 CUDA 12 重新完成了 HierBEM 的构建。

-   将 HierBEM 与 Intel MKL 和 Julia 1.12 集成，解决了调用 Julia API 时的垃圾回收问题。

-   将基于 `reflect-cpp` 的配置文件机制集成到 HierBEM 中。随后进一步扩展了基准求解器，使其能够从配置文件中读取控制参数、边界条件、流形（manifold）以及映射阶数（mapping order）等设置。

-   对三条 H 矩阵组装路径进行了重构，分别是全矩阵组装路径、不采用生产者－消费者模型的 H 矩阵组装路径，以及采用生产者－消费者模型的 H 矩阵组装路径。针对常规单元邻接类型，预先计算并存储映射支撑点和单元值。将计算 Jacobian 行列式、法向量、求积点坐标以及曲面旋度的底层函数改造为各组装路径共享的实现。
    
    对于包含 4041 个节点和 4033 个四边形单元的双球体 Laplace Dirichlet 基准算例，计算耗时从 771 秒缩短至 75 秒。

-   为远场 H 矩阵块组装实现了固定大小的任务缓冲区，并利用 TBB 对聚类树和块聚类树的构建进行了并行化。聚类直径和聚类间距离改为通过包围盒（cuboid）计算，而不再采用点对距离计算。
    
    此外，改进了远场矩阵块为零矩阵时的组装效率。这类零矩阵通常出现在双层势算子 $$K$$ 的 Galerkin 矩阵中，其产生原因是测试空间与试探空间对应的两个平面单元相互平行。

-   实现了基于 ACA 的精度可控远场矩阵组装机制：通过设置初始秩和最大秩，在 ACA 迭代过程中动态扩展远场矩阵块，而不是预先分配最大规模的内存。

-   提高了 Laplace 求解器的计算精度。质量矩阵现在采用与 H 矩阵组装器一致的、依赖于单元的映射对象进行组装。双球体模型中出现的 Neumann 边界数据不均匀现象，最终被追溯到映射处理不一致以及网格类型两个方面。修正之后，基于 blossom-recombine 和细分四边形网格的 Dirichlet 问题均能够获得准确的数值解。

-   启动了瞬态电准静态场 FEM/BEM 耦合求解器的设计与实现工作：
    -   明确了对称耦合形式的数学表达。
    -   完成了配置数据结构以及 CAD/网格处理机制的准备工作。
    -   实现了 SDIRK23 时间积分格式，并通过标量和多维线性常微分方程算例进行了验证。该格式属于单级对角隐式 Runge-Kutta 方法（Singly Diagonally Implicit Runge-Kutta，SDIRK），采用嵌入式 2 阶和 3 阶格式对。
    -   设计并实现了变体矩阵类（Variant Matrix）和块矩阵类，用于统一容纳一组 FEM 稀疏矩阵和 BEM H 矩阵。
    -   将 BEM 边界面的自由度（DoF）支撑点与 FEM 体网格自由度支撑点建立了关联，精度达到机器精度。这得益于新实现的一种基于超限插值（transfinite interpolation）的映射类，该映射类能够保证高阶曲面映射与体网格中边界面所采用的映射保持一致。

{{ "2026-12-31-hierbem-development-progress-in-2026" | backlink }}
