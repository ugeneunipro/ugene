project(QSpec)

set(CMAKE_AUTOMOC ON)

find_package(Qt6 REQUIRED Core Gui Widgets Test Core5Compat)

include(${CMAKE_SOURCE_DIR}/cmake/Common.cmake)

add_definitions(-DBUILDING_QSPEC_DLL)

include_directories(src)
include_directories(../../include)

file(GLOB_RECURSE SRCS src/*.cpp)
file(GLOB_RECURSE HDRS src/*.h)

if (APPLE)
    list(APPEND SRCS src/drivers/GTQtNativeDragMac.mm)
endif ()

add_library(QSpec SHARED ${HDRS} ${SRCS})
if (APPLE)
    set_property(TARGET QSpec PROPERTY OBJCXX_STANDARD 17)
endif ()

target_link_libraries(QSpec Qt6::Core Qt6::Core5Compat Qt6::Gui Qt6::Widgets Qt6::Test)

if (UNIX AND NOT APPLE)
    target_link_libraries(QSpec
            Xtst
            X11
            stdc++fs)
endif ()

if (APPLE)
    target_link_libraries(QSpec
            "-framework AppKit"
            "-framework ApplicationServices")
endif ()

# Standalone driver verification; existing UGENE GUI tests remain unchanged.
option(QSPEC_BUILD_INPUT_DRIVER_PROBE "Build the Qt input backend probe" OFF)
if (APPLE AND QSPEC_BUILD_INPUT_DRIVER_PROBE)
    add_executable(QSpecInputDriverProbe tests/QtInputDriverProbe.cpp)
    target_include_directories(QSpecInputDriverProbe PRIVATE src)
    target_link_libraries(QSpecInputDriverProbe QSpec Qt6::Core Qt6::Gui Qt6::Widgets)
endif ()
